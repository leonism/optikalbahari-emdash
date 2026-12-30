# Search

Status: approved design, implementation in progress.
Owner: this site (`src/utils/search`, `src/pages/api/search.ts`, `src/pages/search.astro`, `src/layouts/Base.astro`).

## Goals

- One in-house search system for the header overlay and `/search`.
- Hybrid results: keyword matching plus semantic (embedding) matching.
- Preserve title/excerpt/body weighting; category/tag display and filtering; snippets; partial words; typos; Indonesian text; related fallback; sorting (`Paling Relevan`, `Terbaru`, `Terlama`); stats; pagination.
- Remove all Algolia code, SDKs, scripts, config, and CSP allowances.
- Keep D1 `optikalbahari-emdashcms` as the single source of truth. Every worker and domain bound to it sees the same index data.

## Non-goals

- Do not use EmDash's built-in FTS index. Its English Porter tokenizer does not fit the corpus.
- Do not add an external search service or a vector database yet.
- Do not rewrite the site UI in React. React is used only for the server-rendered search trigger with shadcn `Kbd`.
- Do not index drafts, scheduled/future posts, deleted posts, or non-public fields.

## Architecture

```text
                    +---------------------------------------+
ec_posts edits ---> | cron every minute (prod + preview)    |
                    | src/worker.ts scheduled()             |
                    +-------------------+-------------------+
                                        | reindexSearch()
                                        v
+--------------------- D1 (bound to DB) ----------------------+
| search_documents   search_fts (FTS5, triggers)             |
| search_document_terms   search_fuzzy   search_embeddings   |
+------------------+---------------------------+--------------+
                   |                           ^
                   | searchPosts()             | embed docs
                   v                           |
     +-------------+-------------+       +------+------+
     | GET /api/search (overlay) |       | Workers AI  |
     | /search SSR page          |       | @cf/baai/bge-m3 |
     +---------------------------+       +-------------+
```

- Keyword search: D1 FTS5 with `unicode61 remove_diacritics 2`, weighted by `bm25()`. Prefix queries cover partial words.
- Typo/partial matching: padded token trigrams in `search_fuzzy`, verified with optimal string alignment distance in the ranker.
- Semantic search: Workers AI `@cf/baai/bge-m3` embeddings stored as `Float32` BLOBs in D1. Ranker scans embeddings directly while the corpus is small. Move to Cloudflare Vectorize when the published corpus approaches a few hundred posts.
- Ranking: one worker-side ranker merges keyword, fuzzy, semantic, title, and taxonomy scores. Overlay and `/search` call the same service, so behavior is identical.
- Freshness: production and preview crons run every minute. New or changed public posts become searchable within 60 seconds. Local development reindexes on demand before serving a search request when the index is stale.

## Data model

Migration SQL lives in `db/search-schema.sql`. It is idempotent (`CREATE ... IF NOT EXISTS`) and owned by search, not by EmDash migrations.

```sql
CREATE TABLE IF NOT EXISTS search_documents (
  id INTEGER PRIMARY KEY,
  document_id TEXT NOT NULL UNIQUE,
  collection TEXT NOT NULL,
  entry_id TEXT NOT NULL,
  slug TEXT NOT NULL,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  image TEXT,
  published_at TEXT,
  updated_at TEXT,
  locale TEXT NOT NULL DEFAULT 'en',
  content_hash TEXT NOT NULL,
  indexed_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_search_documents_collection
  ON search_documents(collection, entry_id);
CREATE INDEX IF NOT EXISTS idx_search_documents_published
  ON search_documents(published_at DESC);

CREATE VIRTUAL TABLE IF NOT EXISTS search_fts USING fts5(
  title, excerpt, body,
  content='search_documents', content_rowid='id',
  tokenize='unicode61 remove_diacritics 2'
);
CREATE TRIGGER IF NOT EXISTS search_documents_ai AFTER INSERT ON search_documents BEGIN
  INSERT INTO search_fts(rowid, title, excerpt, body)
  VALUES (new.id, new.title, new.excerpt, new.body);
END;
CREATE TRIGGER IF NOT EXISTS search_documents_ad AFTER DELETE ON search_documents BEGIN
  INSERT INTO search_fts(search_fts, rowid, title, excerpt, body)
  VALUES ('delete', old.id, old.title, old.excerpt, old.body);
END;
CREATE TRIGGER IF NOT EXISTS search_documents_au
AFTER UPDATE OF title, excerpt, body ON search_documents BEGIN
  INSERT INTO search_fts(search_fts, rowid, title, excerpt, body)
  VALUES ('delete', old.id, old.title, old.excerpt, old.body);
  INSERT INTO search_fts(rowid, title, excerpt, body)
  VALUES (new.id, new.title, new.excerpt, new.body);
END;

CREATE TABLE IF NOT EXISTS search_document_terms (
  document_id TEXT NOT NULL,
  taxonomy TEXT NOT NULL CHECK (taxonomy IN ('category', 'tag')),
  term_id TEXT NOT NULL,
  term_name TEXT NOT NULL,
  term_slug TEXT NOT NULL,
  PRIMARY KEY (document_id, taxonomy, term_id)
);
CREATE INDEX IF NOT EXISTS idx_search_terms_slug
  ON search_document_terms(taxonomy, term_slug);

CREATE TABLE IF NOT EXISTS search_fuzzy (
  trigram TEXT NOT NULL,
  token TEXT NOT NULL,
  document_id TEXT NOT NULL,
  fields INTEGER NOT NULL, -- bitmask: 1 title, 2 excerpt, 4 body
  PRIMARY KEY (trigram, token, document_id)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS idx_search_fuzzy_document
  ON search_fuzzy(document_id);

CREATE TABLE IF NOT EXISTS search_embeddings (
  document_id TEXT PRIMARY KEY,
  model TEXT NOT NULL,
  dimensions INTEGER NOT NULL,
  vector BLOB NOT NULL,
  content_hash TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS search_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
INSERT OR IGNORE INTO search_meta(key, value) VALUES ('schema_version', '1');
```

Notes:

- `document_id` is `posts:<entry_id>`.
- `url` is `/<slug>/`, the canonical post URL served by this site.
- `published_at` is the effective public date: `published_at_override` when set, else `published_at`.
- `content_hash` is SHA-256 over the canonical indexed payload, including title, excerpt, body, slug, URL, image, published date, locale, and taxonomy terms.
- Terms use `taxonomies.name IN ('category', 'tag')`; `term_name` is `taxonomies.label`, `term_slug` is `taxonomies.slug`. Only published, non-deleted terms for the post's locale are indexed.
- FTS rows are kept in sync by the triggers on `search_documents`.
- Embedding rows are valid only while `search_embeddings.content_hash` equals `search_documents.content_hash`. Stale vectors are ignored and re-embedded on the next cron pass.

## Indexing

Entry points:

- `reindexSearch({ db, ai, now, batchSize })` in `src/utils/search/indexer.ts`.
- Production cron: `src/worker.ts` subclasses `EmDashWorker`, calls `super.scheduled(controller)`, then runs `reindexSearch` with `ctx.waitUntil`.
- Preview cron: same trigger in `cloudflare.config.ts` against the preview D1 database.
- Local dev: `src/utils/search/runtime.ts` runs incremental reindex before querying when `import.meta.env.DEV` is true and the last run was more than 60 seconds ago.
- Tests call the indexer directly with a fake AI binding.

Source query:

- `ec_posts` where `status = 'published'`, `deleted_at IS NULL`, and the post is publicly visible now: `published_at IS NULL OR published_at <= now`, `scheduled_at IS NULL OR scheduled_at <= now`. The predicate must match the public content queries used by `src/utils/content/posts-listing.ts`.
- Locale: default site locale (`en`), matching existing content behavior. Additional locales can be indexed later by including `locale` in the visibility filter and document ID.
- Plain text:
  - `title`: `ec_posts.title`
  - `excerpt`: `ec_posts.excerpt` with HTML tags stripped
  - `body`: plain text extracted from Portable Text `content` using `extractPlainText`/`extractText`; paragraph text joined with spaces
  - `image`: resolved featured image URL using the same helper as post cards (`resolvePostImage`), or null
  - terms: query joining `content_taxonomies` to `taxonomies` as described above.

Incremental algorithm per run:

1. Load all public posts and their terms.
2. For each post, build the document payload and `content_hash`.
3. If `search_documents` already has the same hash, skip.
4. Otherwise upsert `search_documents` by `document_id`. The FTS triggers update `search_fts`.
5. Replace taxonomy rows for that document.
6. Replace trigram rows for that document:
   - Normalize text per field.
   - Split into unique tokens per field (minimum token length 2 for fuzzy indexing).
   - Pad each token as `^token$`, emit every 3-character window.
   - Store one row per `(trigram, token, document_id)` with field bitmask for title/excerpt/body.
7. Delete `search_fuzzy`, `search_document_terms`, and `search_embeddings` rows for documents no longer present (or on document delete). Delete stale `search_documents` rows; the delete trigger removes the FTS row.
8. Embed changed documents in batches of 10 per cron run:
   - Input: title, excerpt, and the first 2000 characters of body.
   - Model: `@cf/baai/bge-m3` (1024 dimensions).
   - Store `Float32Array` bytes little-endian in `vector`, plus model, dimensions, and the document hash.
   - If the AI binding is missing, rate-limited, or errors, log a warning and leave the document unembedded. Keyword search still works; the next cron run retries.
   - Never block keyword indexing on embedding success.

Writes are idempotent. Batches stay small to fit Worker limits; a first-time backfill of a few dozen posts takes a few cron ticks for embeddings. D1 is the single database for production workers and domains; apply the schema migration once to `optikalbahari-emdashcms` (and separately to `optikalbahari-emdashcms-preview` for preview).

## Query service

`searchPosts(params, deps)` in `src/utils/search/service.ts` is the only search API. Dependencies:

```ts
type SearchDeps = {
  db: Kysely<unknown>;
  ai?: AiBinding | null;
  rateLimiter?: RateLimitBinding | null;
  clientKey?: string;
  now?: Date;
};
```

Inputs are validated and clamped:

- `q`: trimmed, max 200 characters, max 12 tokens.
- `category`: comma-separated slugs, OR within facet.
- `tag`: comma-separated slugs, OR within facet.
- Filters are ANDed across facets.
- `sort`: `relevance` (default) | `newest` | `oldest`.
- `page`: integer >= 1.
- `pageSize`: integer 1..50, default 10.
- Empty `q` returns an empty response immediately.

### Normalization

`src/utils/search/normalize.ts`:

1. Unicode NFKD, strip combining marks, lowercase.
2. Replace non `[a-z0-9]` runs with a single space, trim.
3. Split on whitespace.
4. Drop common Indonesian/English stopwords for query tokens only when at least one content token remains. Indexed text keeps all tokens.
5. Query tokens shorter than 2 characters are ignored for fuzzy matching; FTS still handles them.

No stemming is applied. Partial words are handled by FTS prefix queries and trigram candidates; Indonesian and cross-lingual meaning is handled by the multilingual embedding model.

### Keyword candidates

- FTS5 query: OR of quoted prefix terms, e.g. `"kacamata"* OR "minus"*`, with double quotes escaped by doubling.
- Rank with `bm25(search_fts, 10.0, 3.0, 1.0)` (title, excerpt, body). Convert the raw score monotonically to 0..1; better (more negative) bm25 maps closer to 1.
- Title boost: normalized title equal to the normalized query adds 0.5; all query tokens present in title adds 0.3; clamp keyword score at 1.
- Fetch up to 200 keyword candidates ordered by bm25 for the corpus size.

### Fuzzy candidates

`src/utils/search/fuzzy.ts`:

- Generate padded trigrams from each query token.
- Query `search_fuzzy` for candidate `(token, document_id, fields)` rows sharing trigrams; aggregate by document and token.
- Accept a candidate token when:
  - query token length >= 3 and candidate token starts with query token (prefix partial); or
  - query token length >= 4 and optimal string alignment distance <= 1 (length 4-6) or <= 2 (length >= 7).
- Score = similarity (`1 - distance / max(len)`) or 0.8 for prefix, multiplied by best matching field weight (title 1.0, excerpt 0.65, body 0.45).
- Merge into keyword score as `keyword = clamp(ftsScore + 0.6 * fuzzyScore + titleBoost)`.

### Semantic candidates

- If query embedding is permitted and AI is available, embed the normalized query with `@cf/baai/bge-m3`.
- Rate limit: `SEARCH_RATE_LIMIT` simple limit 30 requests per 60 seconds keyed by client IP (`CF-Connecting-IP`, fallback `anonymous`). When limited or AI fails, skip semantic search. Keyword search still returns results; the response sets `semantic: false`.
- Load embeddings joined to documents where `search_embeddings.content_hash = search_documents.content_hash`.
- Compute cosine similarity in JS; keep top 20 with cosine >= 0.45 as semantic candidates. Constants live in `src/utils/search/constants.ts` and are calibrated with tests against the real corpus.
- Semantic candidates with no keyword match are still returned. This is the related fallback for conceptually related posts without shared keywords, and the fallback when keyword matching returns nothing.

### Taxonomy score and display

- Match normalized query tokens against normalized category/tag names and slugs.
- `termScore = matched query tokens in terms / total query tokens`, clamped to 0..1.
- Matched terms are returned on the result for display and shown as facet filters. Category/tag matches boost results and never create results by themselves.

### Final score

```text
semantic available:  score = 0.55 * keyword + 0.30 * semantic + 0.15 * term
semantic unavailable: score = 0.75 * keyword + 0.25 * term
```

Every component is clamped to 0..1. Results with score 0 are dropped. Keyword-only matches rank above purely semantic ones unless semantic similarity and term match are strong. Sort by `score DESC, published_at DESC, id ASC` for relevance, by `published_at DESC, id ASC` for newest, and by `published_at ASC, id ASC` for oldest.

### Filters, facets, pagination

- Apply category/tag filters after scoring. A document matches a facet when it has any selected slug for that facet; both facets must match when both are provided.
- Facets are computed from candidates matching the query and the other facet filter, excluding the facet's own filter so users can widen or switch selections. Categories and tags are returned as `{ name, slug, count }`, sorted by count desc then name.
- Total is the number of matched results after filters; slice for pagination.
- If keyword score is zero for all results and semantic matches exist, set `semanticOnly: true` so UI can label them "Mungkin terkait".

### Snippets and highlighting

`src/utils/search/snippets.ts`:

- Choose the best field: excerpt when it contains a query match, else the body window around the first match, else excerpt/title.
- Truncate to about 240 characters on a word boundary with an ellipsis.
- Escape HTML first (`& < > " '`), then wrap matched exact query tokens case-insensitively in `<mark>`; maximum two marks per token. Fuzzy-only and semantic-only matches highlight exact query tokens when present and otherwise return plain escaped text.
- Return both plain `title`/`excerpt` and safe `titleHtml`/`snippetHtml`. Clients render `*Html` with `innerHTML` only from this server output; all other text uses `textContent`.

## API

`GET /api/search` in `src/pages/api/search.ts`, `prerender = false`.

Query parameters: `q`, `category`, `tag`, `sort`, `page`, `pageSize`.

Response `200`:

```json
{
  "query": "kacamata minus",
  "page": 1,
  "pageSize": 10,
  "total": 4,
  "tookMs": 42,
  "semantic": true,
  "semanticOnly": false,
  "results": [
    {
      "id": "posts:01...",
      "slug": "contoh-artikel",
      "url": "/contoh-artikel/",
      "title": "Contoh Artikel",
      "titleHtml": "Contoh <mark>Artikel</mark>",
      "excerpt": "...",
      "snippetHtml": "...<mark>kacamata</mark>...",
      "image": "https://...",
      "publishedAt": "2026-01-01T00:00:00.000Z",
      "categories": [{ "name": "Tips", "slug": "tips" }],
      "tags": [{ "name": "Kacamata", "slug": "kacamata" }],
      "score": 0.82,
      "match": "hybrid"
    }
  ],
  "facets": {
    "categories": [{ "name": "Tips", "slug": "tips", "count": 2 }],
    "tags": [{ "name": "Kacamata", "slug": "kacamata", "count": 3 }]
  }
}
```

- `match`: `keyword` | `semantic` | `hybrid`.
- Invalid `q` over 200 characters returns `400` with `{ "error": "..." }`. Non-GET returns `405`.
- Unexpected errors return `500` `{ "error": "Pencarian tidak tersedia" }`; the overlay and `/search` show an unavailable message.
- `Cache-Control: no-store` so edits show up within the freshness window and results are not shared across active filters.
- Rate-limited or failed semantic calls do not fail the request; `semantic` is `false` and keyword results are returned.

## UI

### Overlay

- Remove Algolia markup, `window.ALGOLIA_CONFIG`, vendor scripts, and `public/assets/js/algolia-search.js`.
- Add `src/components/search/SearchOverlay.astro` rendered from `Base.astro`, and a vanilla controller `public/assets/js/search.js`. No React rewrite.
- Add `src/components/search/SearchTrigger.tsx`: a server-rendered React component using shadcn `Kbd` for the shortcut hint (`⌘K` on macOS, `Ctrl K` elsewhere). Minimal shadcn setup: `components.json`, `src/lib/utils.ts` (`cn`), `src/components/ui/kbd.tsx`; add `clsx` and `tailwind-merge` as direct dependencies.
- Search-only Tailwind utilities (theme + utilities, no preflight) for the Kbd component and trigger, imported in `src/styles/search.css`; the rest of the overlay uses explicit `search-*` styles. Verify Bootstrap cascade does not override Kbd/trigger styles.
- Controller behavior, matching existing overlay features:
  - Open on trigger click or `Cmd/Ctrl+K`; close on `Escape`, close button, or backdrop click.
  - Debounced fetch (200 ms), abort previous request, restore focus, lock body scroll, `aria-modal="true"`, `role="dialog"`, focus trap.
  - Results show image (400x225 cloudinary transform like before, with fallback icon), highlighted title, highlighted excerpt/snippet, category/tag chips, loading skeleton, empty state, error state.
  - Filter & sort panel: category and tag facet checkboxes with counts and "show more", sort select (`Paling Relevan`, `Terbaru`, `Terlama`).
  - Stats: `N hasil` or `Tidak ada hasil`, plus elapsed ms. Pagination with previous/next and page numbers; changing query/filter resets to page 1.
  - Keyboard: ArrowUp/ArrowDown moves selected hit, Enter opens it; selected row scrolls into view.
  - Clear input button; "Lihat semua hasil" link to `/search?q=...` preserving filters/sort.
  - No Algolia branding or attribution.

### `/search`

- Rewrite `src/pages/search.astro` to call `searchPosts` directly on the server with the same params and shared result types. No `emdash` `search()`.
- Keep the existing masthead/card styling. Form supports `q`, category, tag, sort; facet filters and sort as links/controls that preserve the query; server-rendered pagination links; results with title/snippet highlights, image, category/tag chips, date; result count; empty state ("Tidak ada hasil..."), semantic fallback label when `semanticOnly`, and unavailable message on error.
- Works without JavaScript. Add `autofocus` when no query.

## Security and privacy

- Only public published content is indexed. Reuse the public visibility predicate; do not leak drafts, scheduled posts, trashed items, or future `published_at`.
- All SQL uses parameterized Kysely queries; never interpolate user input into SQL or FTS syntax. FTS query tokens are restricted to normalized `[a-z0-9]` tokens and quoted.
- Escape all snippet/title HTML before adding server-generated `<mark>` tags; never echo raw query content.
- Clamp query length, tokens, page size, and fuzzy candidate work.
- Semantic query embedding is rate-limited per IP; only the normalized query text is sent to Workers AI. No user identity or cookie data is sent.
- CSP: search is same-origin (`connect-src 'self'`); remove all Algolia domains from `src/middleware.ts`. No new third-party origins are required.
- Reindexing is only reachable from the cron handler or local dev, not from a public endpoint.

## Operations

Bindings in `cloudflare.config.ts`:

```ts
AI: bindings.ai(),
SEARCH_RATE_LIMIT: bindings.rateLimit({
  namespace: "search-semantic",
  simple: { limit: 30, period: 60 },
}),
```

Preview gets the same bindings and its own cron trigger (`* * * * *`). Update `src/types/cloudflare-workers.d.ts` and `src/stubs/cloudflare-workers.ts` for local Node dev (no AI, no limiter).

Scripts:

```bash
npm run search:migrate:local     # sqlite3 data.db < db/search-schema.sql
npm run search:migrate:remote    # wrangler d1 execute optikalbahari-emdashcms --remote --file=db/search-schema.sql
npm run search:migrate:preview   # same against optikalbahari-emdashcms-preview
```

Deploy order:

1. Apply `db/search-schema.sql` to preview and production D1 (`optikalbahari-emdashcms`). Additive only; old code ignores these tables.
2. Deploy the worker with the `AI` and `SEARCH_RATE_LIMIT` bindings and preview cron.
3. Wait for the next cron run (<= 60 seconds) or trigger manually; verify counts:
   `SELECT COUNT(*) FROM search_documents`, `SELECT COUNT(*) FROM search_fts`, and `SELECT COUNT(*) FROM search_embeddings`.
4. Verify the site and workers bound to `optikalbahari-emdashcms` return the same results.
5. Remove Algolia files and CSP entries in the same release.

Rollback:

- Keyword search has no external dependency; if Workers AI is unavailable, results degrade to keyword-only and log a warning.
- If the feature must be disabled, revert the site code. The `search_*` tables are additive and can stay; dropping them is only needed when abandoning the feature.
- Do not drop tables before confirming no deployed worker references them.

Monitoring:

- Log reindex counts (`indexed`, `deleted`, `embedded`, `failed`) and duration from the cron handler.
- Log semantic failures without query text at error level; rate-limit skips at debug/warn.
- Track `tookMs` in API responses.

Cost and scale:

- Embeddings: 1024 floats = 4 KB per document; queries embed once per semantic search subject to the rate limit.
- D1 storage for fuzzy trigrams is the largest component but remains small for dozens of posts.
- At a few hundred posts, replace the JS cosine scan with Cloudflare Vectorize behind the same service interface.

## Testing

Test runner: Vitest (`npm test`) with a test-only Kysely dialect over Node 22's built-in `node:sqlite`, loading `db/search-schema.sql`. No network or real Workers AI in tests.

Unit and integration coverage:

- Normalization: diacritics, punctuation, case, Indonesian/English stopwords, token limits.
- Fuzzy: trigram generation, prefix partials (`kacam` -> `kacamata`), typos (`kacmata`, `kacamataa`), distance thresholds.
- Snippets: HTML escaping, `<mark>` only around matches, truncation, XSS input (`<script>`, quotes).
- Ranking: title weight over body, excerpt middle weight, taxonomy boost, semantic-only related results, semantic unavailable reweighting, zero-score drop, sort orders.
- Filters/facets: OR within facet, AND across facets, facet counts exclude own facet, pagination and totals.
- Indexing: idempotent second run makes no writes; edited post updates doc/FTS/fuzzy/terms; deleted/unpublished/deleted post removed; draft/scheduled/future post absent; term changes update hash; embedding failures retry and stale hash embeddings ignored; AI missing degrades gracefully.
- API: validation, response shape, HTML safety, `semantic: false` degradation.
- Worker cron: subclass invokes EmDash scheduled work and reindex; not broken if reindex throws.

Manual verification:

- Local dev (`npm run dev`) after `npm run search:migrate:local`: overlay opens via button and Cmd/Ctrl+K, searches Indonesian and English queries, partial words, typos, semantic-only concepts, filters, sort, pagination, keyboard navigation, clear/close, mobile layout.
- `/search` works with and without JS; query/filters/sort/pagination persist in URL.
- Draft/future/deleted post never appears.
- Network tab: no requests to Algolia domains; CSP has no Algolia entries; repo grep for `algolia`/`instantsearch` finds no live references (backup SQL under `migration/stage7-output` is historical data and not touched).
- `npm run build` and `npm run build:cf` succeed; worker bundle includes AI and rate-limit bindings.
