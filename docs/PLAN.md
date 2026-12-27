# Architecture decision update (2026-12-27)

This decision supersedes older plan text below that describes separate preview resources.

- Use only Worker `optikalbahari-emdash`.
- Use only D1 database `optikalbahari-emdashcms` for local development and remote runtime.
- Cloudflare Worker Previews provide branch-specific preview URLs from the existing Worker.
- Local development uses Cloudflare remote bindings (`dev: { remote: true }`) rather than local SQLite.
- PR CI is build and dry-run only. It must not automatically apply D1 migrations or import content because the shared D1 is also used by the deployed Worker.
- Before a shared-D1 migration or content import, create and verify a D1 backup, then run the reviewed operation separately.
- Do not deploy `main`, change the production Worker, or alter production custom domains as part of this PR.
- Do not create a second preview Worker or D1. Obsolete preview-only resources are cleanup candidates only after checking active references.

---

# Jekyll -> EmDash migration stages (Optikal Bahari)

Source: `https://github.com/leonism/optikalbahari` (Jekyll/Bootstrap/Cloudflare Pages)  
Target: this repo (`/Volumes/DATA/emdash/landingpage`, Astro+EmDash).  
Mode: run one stage at a time; do not start next stage until exit criteria pass.

## Master contract (every stage must preserve)

| ID | Contract | Must hold |
|---|---|---|
| C1 | URL parity | Old indexed URL returns same content (200) or single 301 to canonical successor. No new 404. |
| C2 | Permalink shape | Legacy `/:title/` remains canonical for migrated pages/posts unless explicit 301 map approved. |
| C3 | Metadata parity | title, description, canonical, robots, OG/Twitter, JSON-LD, lang `id-ID`, dates, image alt, link titles preserved. |
| C4 | Sitemap parity | `/sitemap.xml` and `/sitemap-images.xml` live, valid, contain canonical old URLs. |
| C5 | Robots parity | `/robots.txt` live; sitemap refs kept; Cloudflare content-signal block kept. |
| C6 | Image parity | Cloudinary URLs (`assets.optikalbahari.com`) unchanged; no broken image/OG image. |
| C7 | Redirect parity | Existing `_redirects` rules preserved verbatim; only append tested rules. |
| C8 | SEO asset parity | OG components/tags, JSON-LD (business/address/ratings/reviews/FAQ/Product/Breadcrumb/WebPage/Article as applicable), `llms.txt`, `llms-full.txt`, and per-page markdown mirror (`/slug/index.md`) preserved or intentionally mapped. |
| C9 | Performance/compression parity | HTML/CSS/JS/build output compression and cache behavior preserved or improved (no SEO regressions). |
| C10 | Rollback | Old Jekyll deploy remains available until Stage 8 exit. |

## Stage 0 — Baseline inventory (no code changes)
**Goal:** freeze source truth; produce machine-readable migration inputs.

**Outputs (checklist)**
- [x] `/tmp/optikalbahari` source clone created during Stage 0 (ephemeral; reclone if missing).
- [x] `migration/inventory.csv` created (all posts/pages/data/static SEO files).
- [x] `migration/url-map.csv` created (old_url -> new_url/status/source).
- [x] `migration/baseline-live.json` created (status/meta/canonical/OG/Twitter/JSON-LD/h1/alt/link-title + markdown mirror per URL).
- [ ] `migration/gsc-top-urls.csv` saved (manual GSC export). (placeholder only: contains header/comment, no real rows; export GSC Performance > Pages/Queries landing pages and replace file)
- [x] `migration/redirects-source.txt` copy of `_redirects` for diff baseline.
- [x] `migration/cloudinary-assets.csv` created (all Cloudinary URLs + usage).
- [x] `migration/llms-baseline.txt` notes for `llms.txt` and `llms-full.txt` parity.
- [x] `migration/markdown-mirror-inventory.csv` created (`/slug/index.md` URL, source page, content-type).
- [x] `migration/well-known-inventory.txt` created (all `.well-known` files + decision).
- [x] `migration/build-behavior-notes.md` created (postbuild/compression/SW/image pipeline parity notes).

**Actions**
1. Clone source read-only: `git clone --depth=1 https://github.com/leonism/optikalbahari /tmp/optikalbahari`.
2. Inventory content:
   - posts: `_posts/*.md` count + frontmatter fields.
   - pages: `_pages/**/*.md|html` (currently ~67), root pages (`index.md`, `404.md`).
   - data: `_data/**` (`reviews.json` Google Maps scrape, `.reviews_meta.json`, `.reviews_timestamp`, `test_reviews.json`, nav/social files if present).
   - static SEO files: `sitemap.xml`, `sitemap-images.xml`, `robots.txt`, `_redirects`, `_headers`, `llms.txt`, `llms-full.txt`, `google*.html`, `CNAME`, `.well-known/**`.
   - markdown mirrors: source serves per-page markdown at `/slug/index.md` (`content-type: text/markdown`); confirm full coverage.
   - `.well-known` inventory: `agent-card.json`, `agent-skills/*`, `api-catalog`, `http-message-signatures-directory`, `mcp/server-card.json`, `oauth-protected-resource` (keep/301/drop decision per file).
   - SEO implementation: OG/meta tags, JSON-LD blocks (Organization/LocalBusiness/Optician, PostalAddress, GeoCoordinates, OpeningHours, AggregateRating/Review, BreadcrumbList, Article/WebPage), canonical/hreflang/lang.
   - Build/deploy: `wrangler.json`, `package.json` scripts (`fetchreviews`, `build:prod`, `postbuild`), `_scripts/post-built/*` (consolidate, purge, critical, minify html/js, responsive images, image conversion, sw precache, compression), `sw.js` behavior.
3. Build `migration/inventory.csv` columns: `source_path,type,slug,old_url,permalink,title,subtitle,description,keywords,lang,date,author,categories,tags,background,comments,layout,canonical,notes`.
4. Build `migration/url-map.csv` columns: `old_url,new_url,status,source,validated`.
5. Capture live baseline (production): for each old URL save HTTP status, final URL, title, meta description, canonical, og:*/twitter:* tags, JSON-LD payloads, h1, featured image/og:image, image alts, key link titles/anchors, markdown-mirror URL (`/slug/index.md`) status/content-type. Store `migration/baseline-live.json`.
6. Capture top GSC URLs/pages (manual export from Search Console) into `migration/gsc-top-urls.csv`.
7. Snapshot Cloudinary usage: extract all `assets.optikalbahari.com` URLs from content/templates/data into `migration/cloudinary-assets.csv` (source file, URL, type, used_on).
8. Snapshot dynamic/structured data: `reviews.json` (rating, count, author, text, date, response, address/geo, place URL) and decide how it feeds testimonials + JSON-LD AggregateRating/Review.

**Validation**
- `find /tmp/optikalbahari/_posts -type f | wc -l` equals imported-post count target.
- `inventory.csv` has no blank `slug` or blank `old_url` for indexable content.
- `url-map.csv` covers 100% sitemap URLs + top GSC URLs + redirected URLs from `_redirects`.
- Baseline crawl script returns status for every mapped URL; 0 unknown rows.
- Manual spot check 10 URLs in browser match baseline data.

**Exit criteria**
- Inventory + URL map reviewed; no unmapped indexed URL.
- Artifact set exists: `inventory.csv`, `url-map.csv`, `baseline-live.json`, `gsc-top-urls.csv`.

**Rollback:** none (read-only).

## Stage 1 — Target schema & routing in EmDash
**Goal:** EmDash can represent source content and serve old slugs.

**Outputs (checklist)**
- [x] `seed/seed.json` schema updated for migration fields (including SEO/OG/alt/link-title fields).
- [x] EmDash types regenerated (`emdash-env.d.ts` / generated types).
- [x] Legacy route implemented (`src/pages/[slug].astro` or approved equivalent).
- [x] Pagination route parity decided/implemented (`/posts/`, `/posts/page/:num/` or 301 map).
- [x] 404 page updated for parity.
- [x] One sample page entry migrated and routable. (`/periksa-mata-gratis-optikal-bahari/` 200)
- [x] One sample post entry migrated and routable. (`/kacamata-cicilan/` 200)
- [x] SEO CMS fields verified editable (meta title/desc, OG/Twitter, image alt, link title). (seed applied local EmDash, types regenerated)

**Actions**
1. Extend `seed/seed.json` schema (posts/pages) for migration fields:
   - `excerpt` (text) keep, add `subtitle` (text), `seoDescription` (text), `seoKeywords` (text/array), `lang` default `id-ID`, `authorName`/byline ref, `legacyPath` (text, unique), `publishedAt`/source date if needed, `commentsEnabled` (bool) if needed.
   - SEO fields ported to CMS (editable per page/post): `seoTitle`/meta title override, `seoDescription`, `ogTitle`, `ogDescription`, `ogImage` (or featured image fallback), `ogImageAlt`, `twitterTitle`, `twitterDescription`, `twitterImageAlt`, canonical/robots as needed.
   - image remains object `{src,alt}` (Cloudinary URL goes in `src`); body image alts preserved.
   - link metadata: preserve link `title` attributes where present in source content/templates.
   - frontmatter parity source: Jekyll uses `title, subtitle, description, keywords, lang, date, author, categories, tags, background, permalink, comments`.
2. Confirm taxonomies match source (`category`, `tag`); add terms from inventory (example: category `Lensa`, tag `layanan/optikal`).
3. Add legacy route(s) in `src/pages/`:
   - `src/pages/[slug].astro` resolves old top-level slug for page/post (Jekyll global permalink `/:title/`).
   - support legacy internal links ending in `/index.md` via redirect/normalization.
   - keep `/pages/[slug].astro` and/or `/posts/[slug].astro` as internal routes; canonical points to chosen public URL.
4. Add pagination route parity for `/posts/` and `/posts/page/:num/` (or 301 to chosen structure).
5. Add 404 parity (`src/pages/404.astro` content/links).
6. Configure image handling for Cloudinary (`assets.optikalbahari.com`) in `astro.config.mjs` only if it preserves URL/canonical behavior; default to unchanged external URLs.
7. Regenerate types: `npx emdash types --url http://localhost:4321`.

**Validation**
- `npm run typecheck` passes.
- Create test entry with legacy slug via CLI; GET `http://localhost:4321/<slug>/` returns 200.
- Duplicate slug collision test: page/post slug conflict detected and resolved by rule.
- `legacyPath` uniqueness enforced (or script-level check).
- `npx emdash schema list/get posts --url http://localhost:4321` shows required fields.

**Exit criteria**
- One sample migrated post + one sample migrated page render at legacy URL.
- Contract check: C1,C2 on sample URLs.

**Rollback:** git revert schema/route commit; DB reset local only.

## Stage 2 — SEO, metadata, sitemaps, robots
**Goal:** new pages emit old SEO signals.

**Outputs (checklist)**
- [x] SEO head component/layout wiring in place (title/meta/canonical/robots/OG/Twitter).
- [x] OpenGraph component(s) in place (reusable OG/Twitter meta rendering, per-page overrides).
- [x] JSON-LD templates in place: Organization/LocalBusiness/Optician, PostalAddress, GeoCoordinates, OpeningHours (if used), ContactPoint, sameAs, logo/image; AggregateRating/Review when source has ratings/reviews; Article/BlogPosting; WebPage; FAQPage/ImageObject/Product/WebSite/BreadcrumbList as applicable. (core helpers; FAQ/Product/Review need data wiring during import)
- [x] `sitemap.xml` route/output live.
- [x] `sitemap-images.xml` route/output live.
- [x] `robots.txt` parity output live (public/robots.txt copied).
- [x] `llms.txt` parity output live.
- [x] `llms-full.txt` parity output live.
- [x] Markdown mirror endpoints live (`/slug/index.md`, `text/markdown`).
- [x] RSS/feed URL parity confirmed (`/feed.xml` or documented 301).
- [x] Google verification files present in `public/`.
- [x] `migration/seo-diff-sample.csv` (baseline vs new SEO fields). (baseline filled; new-render column pending full import/render compare)

**Actions**
1. Add SEO head component (layout-level): title, meta description, canonical, robots, OG, Twitter, article dates, author, locale. Values come from EmDash CMS fields (per-entry overrides) with deterministic fallbacks.
2. Add dedicated OpenGraph component(s) for consistent OG/Twitter rendering (home/page/post defaults + per-entry overrides: `og:title`, `og:description`, `og:url`, `og:image`, `og:image:alt`, `og:type`, `twitter:card`, `twitter:image`, `twitter:title`, `twitter:description`, `twitter:image:alt`, etc.). All values sourced from EmDash CMS fields with fallbacks.
3. Add JSON-LD:
   - global: `Organization`/`LocalBusiness`/`Optician` (name, URL, logo, image, telephone/email, sameAs, `PostalAddress`, `GeoCoordinates`, opening hours, area served as applicable).
   - NAP source: use real business data from source (`Jl. Bend. Jago No.447, RT.15/RW.1, Utan Panjang, Kemayoran, Jakarta Pusat 10650`, phone/WA +6281932235445, geo from reviews data, hours 09:00-21:00 WIB / per source). Do not guess missing values.
   - ratings/reviews: `AggregateRating` and/or `Review` only where real source data exists (`_data/reviews.json` / live business rating). No invented ratings.
   - page-specific blocks seen on source: `WebPage`, `FAQPage` (where page has Q/A), `ImageObject`, `Product`/service offers (only when real), `WebSite`, `BreadcrumbList`.
   - post: `BlogPosting`/`Article` (headline, description, image, datePublished/dateModified, author, publisher, mainEntityOfPage).
   - page: `WebPage` (+ business/service context where relevant).
   - `BreadcrumbList` where applicable.
4. Implement sitemap endpoints:
   - `src/pages/sitemap.xml.ts` (or `.xml` route) – canonical URLs, lastmod.
   - `src/pages/sitemap-images.xml.ts` – image locs (including Cloudinary image URLs).
5. Implement `src/pages/robots.txt.ts` (or static in `public/`) preserving rules + sitemap links + Cloudflare content-signal block.
6. Port `llms.txt` and `llms-full.txt` as static files or routes with equivalent content/URLs (llms-full is strategic long-form doc; preserve content/version intent).
7. Preserve markdown-mirror behavior: every indexable HTML page also serves markdown at `/slug/index.md` (source does this; content-type `text/markdown`). Implement via route/endpoint or static generation; include in sitemap/llms links as source does.
8. Preserve `/feed.xml` (`rss.xml.ts`) fields: title/link/guid/date/description.
9. Keep Google verification files in `public/` exact filenames/content (`google0c190acaa31b5633.html`, `google4916a5a4d16ee0e6.html`).

**Validation**
- `npm run build` passes.
- For sampled URLs (home, 5 posts, 5 pages): compare baseline vs new:
  - title equal/approved equivalent
  - description present
  - canonical exact
  - OG/Twitter tags present (`og:title/description/url/image/type`, `twitter:card/image`) 
  - JSON-LD valid (Rich Results test / JSON parse), including address/rating/review fields when present in source
- `curl -sI localhost:4321/sitemap.xml` 200 + XML valid.
- `curl -s localhost:4321/sitemap.xml` contains all URL-map canonical URLs.
- `curl -s localhost:4321/sitemap-images.xml` 200 and includes featured image URLs.
- `curl -s localhost:4321/robots.txt` includes both sitemap lines and existing disallows/content-signal policy.
- `curl -sI localhost:4321/llms.txt` and `/llms-full.txt` return 200; content parity reviewed.
- `curl -sI localhost:4321/kacamata-cicilan/index.md` (sample) returns 200 with `content-type: text/markdown`.
- Feed validates (`/feed.xml`/`/rss.xml` decision documented; old feed URL 301 if renamed).

**Exit criteria**
- C3,C4,C5 pass on sample + automated checks.

**Rollback:** revert SEO/sitemap commit; keep Stage 1.

## Stage 3 — Tailwind theme port (Bootstrap removal)
**Goal:** visual parity/brand refresh in Tailwind; no Bootstrap runtime.

**Outputs (checklist)**
- [x] Tailwind integrated in Astro build (Vite plugin added; build pass). Admin route untouched.
- [x] Brand theme tokens/config defined (colors/type/spacing/container). (`src/styles/tailwind.css` + `src/styles/theme.css`).
- [x] Core layout/components ported (header/nav/footer/CTA/cards/pagination/prose) with brand theme.
- [x] Home, posts index, post detail, generic page, 404 templates ported/styled (brand home + tokenized templates).
- [x] Bootstrap/jQuery assets and classes removed from source (no bootstrap in src/config/package).
- [x] `migration/ui-qa-screenshots/` captured for key pages/breakpoints (home 390/768/1024/1440, post 390).
- [x] HTML/CSS/JS compression settings configured and verified (`compressHTML: true`, Vite minified build).
- [x] Build output compression (minify/bundle/compress assets) configured and verified (minified dist assets). Brotli/gzip at Cloudflare edge.

**Actions**
1. Add Tailwind (Astro integration). Keep EmDash admin styles isolated.
2. Create Tailwind theme tokens mapped to Optikal brand (colors/type/spacing/radius/shadow/container). Keep Inter or choose brand font deliberately.
3. Rebuild components:
   - `Header.astro`, nav/mobile menu, footer, CTA WhatsApp/button.
   - home sections/cards (service cards, testimoni, product/category cards).
   - post card/list, pagination, byline/meta, article prose.
   - page templates: home, post detail, posts index, generic page, contact/lokasi, 404.
4. Replace Bootstrap markup patterns from Jekyll content templates (`card-deck`, `card shadow p-3 mb-5 rounded`, grid classes) with Tailwind equivalents.
5. Remove Bootstrap CSS/JS/jQuery dependencies; no CDN bootstrap.
6. Keep Cloudinary images responsive (`loading`, `decoding`, width/height where known, alt). Preserve Cloudinary delivery domain/params behavior (current include uses `assets.optikalbahari.com`, AVIF/srcset, lazy).
7. Configure compression/minification (replace old Jekyll postbuild outcomes):
   - HTML compression/minify.
   - CSS minification/bundling + unused CSS removal (Tailwind purge/build).
   - JS minification/tree-shaking.
   - image optimization where applicable (but do not break Cloudinary external URLs).
   - service worker precache decision (old build used workbox precache) — port or explicitly drop.
   - build output compression/fingerprinted assets (`br`/`gzip` delivery on Cloudflare).

**Validation**
- `npm run build` passes; no Bootstrap asset references: `rg -n "bootstrap|jquery|card-deck" src public`.
- Responsive manual QA: 360/768/1024/1440 for home, post, page, posts index, contact/lokasi.
- Keyboard nav/focus visible; mobile menu usable.
- HTML/CSS/JS minified in build output (inspect `dist/` assets; no unminified production bundles).
- Compression active on served responses (`content-encoding: br` or `gzip` for HTML/CSS/JS).
- Lighthouse (preview): SEO not regressed; no major CLS from images.
- Visual parity review against key old pages (screenshots side-by-side).

**Exit criteria**
- All target templates render with Tailwind only.
- C6 image rendering intact.

**Rollback:** revert theme commits; content/routes remain.

## Stage 4 — Redirects, headers, static parity
**Goal:** Cloudflare behavior matches old site.

**Outputs (checklist)**
- [x] `public/` created (target currently has none).
- [x] `public/_redirects` contains verbatim old rules + documented additions. (no additions)
- [x] `public/_headers` parity file in place.
- [x] Static parity files in `public/` (`google*.html`, `favicon.ico`, `llms.txt`, `llms-full.txt`, `CNAME` if needed, required `.well-known`).
- [x] `sw.js` decision implemented (ported or explicit removal note). (explicit drop; see migration/stage4-deploy-notes.md)
- [ ] Cloudflare Workers adapter/config wired and build-validated. (`@astrojs/cloudflare` + EmDash D1/R2 adapters map `DB`/`MEDIA`; `cf deploy --prebuilt` path documented; active Worker name preserved as `optikalbahari-emdash`; CI build check pending)
- [x] Mode-based isolated preview configuration added for separate Worker, D1, R2, and KV resources. (preview Worker `optikalbahari-emdash-preview`; D1 `optikalbahari-emdashcms-preview` and R2 `optikalbahari-emdashcms-media-preview` provisioned in APAC; isolated preview KV namespace created)
- [ ] Compression/cache behavior verified on preview (HTML/CSS/JS/assets). (preview configuration ready; live `br`/`gzip`, HTML revalidation, immutable caching, and `.well-known` content-type checks remain)
- [x] `migration/redirect-diff.md` documents any added/changed rule.

**Actions**
1. Copy `_redirects` into `public/_redirects` verbatim. Append only new rules needed by EmDash route differences (document each). Keep current live-domain redirects and slash-normalization rules.
2. Copy/adapt `_headers` into `public/_headers` (cache rules, CORS for images if needed, `.well-known` content-types, security headers as appropriate). Preserve `/api/reviews/` access policy decision.
3. Port static files: `google*.html`, `favicon.ico`, `llms.txt`, `llms-full.txt`, `CNAME` (if needed for repo/deploy reference), `.well-known/*` required (`agent-card.json`, `agent-skills/*`, `api-catalog`, `http-message-signatures-directory`, `mcp/server-card.json`, `oauth-protected-resource`), `sw.js` decision (port or intentionally drop with note).
4. Use Cloudflare Workers for the EmDash runtime. Keep Node/SQLite/local uploads for local development; for `DEPLOY_TARGET=cloudflare`, use `@astrojs/cloudflare` plus EmDash `d1({ binding: "DB" })` and `r2({ binding: "MEDIA" })`. For isolated preview use `npm run build:cf:preview` then `cf deploy --prebuilt --mode preview`; this selects separate Worker, D1, R2, and KV resources plus a preview site URL. The preview D1 and R2 have already been provisioned separately in APAC. For production use `npm run build:cf` then `cf deploy --prebuilt` only at Stage 7. Preserve the existing `optikalbahari-emdash` Worker identity and production bindings; do not deploy preview code to it, rename it, or attach production domains during Stage 4. The legacy Pages project continues serving production until Stage 7.
5. Preserve Cloudflare edge compression for text responses and immutable caching for fingerprinted assets. Keep `public/_headers` and `public/_redirects` for static assets, but apply matching legacy redirects and the old HTML security-header policy in Astro middleware because Workers static-asset rules do not apply to Worker-generated SSR responses. Preserve Markdown content negotiation for existing EmDash mirrors.

**Validation**
- `npm run typecheck` passes and `npm run build:cf` emits the Cloudflare Worker/static-asset output, including `_redirects`, `_headers`, and verification files.
- `node scripts/verify-stage4-parity.mjs` passes: redirect source/public parity, representative exact/wildcard rules, required static files, and static header policies.
- Redirect source and deployed static file remain byte-identical; representative exact and wildcard rules are checked by the parity script, while the same source snapshot drives SSR redirects in Astro middleware.
- Headers test on preview: HTML cache `max-age=0/must-revalidate` (or chosen), static assets immutable, `.well-known` content-type.
- `llms.txt` and `llms-full.txt` reachable on preview.
- Compression check: HTML/CSS/JS responses compressed (`br`/`gzip`); no accidental no-transform on text assets.
- `curl` Google verification file exact match.

**Exit criteria**
- C7 passes (source and target redirect files remain identical; SSR middleware applies the same rules).
- Typecheck and Cloudflare build pass in GitHub Actions.
- A deployed Worker preview confirms SSR redirects, security/cache headers, Markdown content negotiation, and compressed HTML/CSS/JS delivery. Until preview evidence is recorded, Stage 4 remains open.

**Rollback:** restore prior `_redirects/_headers` commit.

## Stage 5 — Content & media migration (idempotent)
**Goal:** all source content and review data represented in EmDash staging, with Cloudinary assets retained externally.

**Outputs (checklist)**
- [x] `scripts/import-jekyll-to-emdash.mjs` created with dry-run default, staging-only write guard, source frontmatter parsing, Liquid/include handling, Markdown conversion, Cloudinary URL preservation, and read-before-update concurrency.
- [x] Taxonomy term seed expanded from the frozen source inventory; 4 categories and 10 tags are in the dry-run taxonomy plan; importer creates missing `category` and `tag` terms idempotently on staging.
- [x] Source-backed dry-run completed: 97/97 content entries prepared (30 posts, 67 pages), 0 source read failures, 0 conversion blockers.
- [x] Cloudinary image preflight passed: 273 unique URLs checked, 0 failed; 1,046 source image references recorded.
- [x] Review snapshot reconciled: 515 source records, 2 legacy display exclusions retained as flags.
- [x] `migration/reviews-collection-schema.json` and `scripts/import-reviews-to-emdash.mjs` implemented with dry-run default, preview-only target guard, idempotent upsert, publish/unpublish handling, and 515-ID verification.
- [x] Editorial byline finalizer implemented; it verifies/creates the Optikal Bahari guest byline and assigns it to all 97 imported pages/posts without overwriting existing credits.
- [x] `migration/stage5-output/taxonomy-plan.json`, `import-report.json`, `content-map.json`, `seo-field-map.csv`, `seo-diff-sample.csv`, `cloudinary-url-map.csv`, `image-check.csv`, `reviews-import.json`, `reviews-import-plan.json`, `reviews-import-report.json`, `reviews-content-map.json`, and `database-migration-report.json` generation implemented.
- [ ] Taxonomy terms applied to staging and content term associations verified.
- [ ] EmDash 1.8.0 migration manifest applied to preview D1; stale lock handled only through the supported EmDash CLI; `emdash migrate --check` passes.
- [ ] Pages and posts imported to staging.
- [ ] 97/97 pages/posts have the Optikal Bahari editorial byline assigned and source author labels preserved in `author_name`.
- [ ] Generated import report reviewed: 0 failed and 0 unresolved blockers.
- [ ] Cloudinary image URL checks complete (no image re-upload; original delivery domain retained).
- [ ] All 515 reviews imported to the hidden collection; displayable reviews published, 2 excluded reviews retained as drafts, and `reviews-import-report.json` verified.

**Actions**
1. Run the read-only preflight workflow `.github/workflows/stage5-preflight.yml`. It checks out the public Jekyll source read-only, generates dry-run manifests, and uploads the report as a CI artifact. It performs no remote CMS writes.
2. Inspect every blocked conversion diagnostic. The importer refuses `--apply` if a source file is unreadable, a slug collides, or unsupported Liquid/form/script content remains. Port interactive forms or unsupported blocks as dedicated Astro components before importing those entries.
3. Confirm the preview Access service-token credentials, the `CLOUDFLARE_API_TOKEN` secret with D1 Edit permission, and an EmDash staging API token with content publish, schema, taxonomy, and byline permissions. The post-deploy runner first applies the EmDash migration manifest to the preview D1, then the staging importer applies content only to the isolated Optikal Bahari Workers Preview URL with `--apply --confirm-staging`; production and custom domains are rejected.
4. Import pages and posts in an idempotent, read-before-write sequence. Existing entries are skipped when fields match; updates require the latest EmDash revision token.
5. Apply source taxonomy terms before content writes. Preserve author name and source dates. Do not invent authors, metadata, or content.
6. Run `npm run migration:reviews` after pages/posts import. It creates/verifies the hidden reviews collection, imports all 515 source records, publishes only displayable reviews, keeps the two excluded records as drafts, and assigns the editorial byline to all 97 pages/posts. The reviews remain attributed to their Google reviewers and retain their source links.
7. Check Cloudinary URLs (HEAD, with GET fallback), compare rendered images and alt text, and record failures. Do not bulk re-upload images to R2.

**Validation**
- Dry-run report accounts for all 30 posts and 67 pages; any exclusions have source paths and diagnostics.
- `import-report.json`: 0 failed and 0 blocked before applying.
- Re-run importer: 0 duplicate creates; unchanged records are skipped.
- Spot QA hardest 10 pages/posts: no raw Liquid, correct images and link titles, expected body content.
- Verify all source URLs resolve to 200 or an explicitly mapped 301 on staging.
- Verify all external Cloudinary images return 200 and alt text remains present.

**Exit criteria**
- All 30 posts and 67 pages imported or explicitly documented with an approved exclusion; taxonomy terms and byline verified; image checks pass; import report is clean.

**Rollback:** stop staging writes; preserve import manifests and re-import into a reset/recreated staging database only after a backup. Never touch production data.

## Stage 6 — Preview parity audit
**Goal:** prove no-rank-loss readiness on the deployed staging preview.

**Outputs (checklist)**
- [x] Preview deployment URL recorded in `migration/stage4-deploy-notes.md`.
- [x] `scripts/audit-stage6-preview.mjs` created for authenticated URL, redirect, metadata, sitemap, endpoint, internal-link, and image checks.
- [x] `scripts/audit-stage6-offline.mjs` created to validate source coverage, image checks, SEO field mapping, taxonomy plan, and canonical-path differences without preview credentials.
- [x] `migration/stage6-offline-output/offline-parity-report.md` generated and reviewed in CI. All offline checks passed; 23 legacy canonical-path differences are listed for manual review because the baseline points to other URLs.
- [ ] `migration/stage6-output/parity-report.md` generated and reviewed.
- [ ] `migration/stage6-output/url-audit.csv` generated and reviewed.
- [ ] `migration/stage6-output/redirect-audit.csv` generated and reviewed.
- [ ] `migration/stage6-output/broken-links-images.csv` empty or all issues resolved.
- [ ] `migration/stage6-output/seo-diff-sample.csv` populated with rendered title, description, canonical, OG, Twitter, H1, and JSON-LD values.
- [ ] Top GSC/manual QA checklist completed.

**Actions**
1. Complete the preview-scoped Cloudflare Access service-token secret configuration and pass the authenticated Stage 4 smoke test. Do not change the account-wide `All Workers` Access policy.
2. Complete Stage 5 import into the isolated preview before comparing migrated content.
3. Run `npm run migration:audit` with `PREVIEW_URL`, `CF_ACCESS_CLIENT_ID`, and `CF_ACCESS_CLIENT_SECRET` supplied as environment variables. The crawler writes CSV and JSON/Markdown evidence to `migration/stage6-output/`.
4. Compare the old URL baseline, metadata, canonical paths, redirects, sitemap, robots, llms files, .well-known resources, markdown mirrors, image URLs, and internal links.
5. Manual QA: home, contact, lokasi, periksa-mata-gratis, kacamata-cicilan, testimoni, KJP pages; one post per category/tag; mobile navigation, WhatsApp CTA and forms; `/index.md` and no-trailing-slash variants.
6. Run Lighthouse and Rich Results checks on representative pages. Compare SEO score with the captured baseline.
7. Add the Google Search Console top-URLs export when available. The current `migration/gsc-top-urls.csv` is still a header/comment placeholder, so GSC-priority coverage cannot be claimed complete.

**Validation (pass/fail)**
- 100% old indexed URLs: 200 or intended 301; zero unexpected 404.
- 100% canonicals match the URL map.
- 0 missing meta descriptions on indexable pages.
- OG/Twitter/JSON-LD parity passes on samples.
- 0 broken internal links/images on crawled set; all Cloudinary URLs return 200.
- Sitemaps, robots, llms, .well-known and sampled Markdown mirrors return expected status/content type.
- Sitemap contains all canonical indexable URLs and no noindex URLs.
- HTML/CSS/JS compression and immutable asset caching pass.
- Lighthouse SEO >= 95 on sampled pages or >= baseline.
- GSC top-20 manual QA is complete once the export is supplied.

**Exit criteria**
- Audit report signed off with all technical checks green. GSC-specific completion is explicitly noted if the export remains unavailable.

**Rollback:** stop; fix on preview only. No production changes.
## Stage 7 — Production deploy & cutover
**Goal:** switch traffic safely.

**Outputs (checklist)**
- [ ] Cloudflare account/project confirmed (prod + optional staging).
- [ ] D1/R2/DO bindings created and mapped.
- [ ] Prod EmDash env/bindings/secrets configured.
- [ ] Prod deployment URL recorded.
- [ ] Prod content import completed (report saved).
- [ ] Domain cutover executed (www/apex as planned).
- [ ] Sitemaps submitted to GSC/Bing.
- [ ] `migration/cutover-log.md` recorded (time, DNS change, checks, rollback owner).
- [ ] Production dependency security audit in `migration/security-dependency-audit.md` remediated or explicitly risk-accepted; no unreviewed high-severity findings.

**Actions**
1. Confirm deployment target and account:
   - Cloudflare account: **TBD (confirm owner account/email)**.
   - Zone: `optikalbahari.com` (active in Cloudflare DNS).
   - Domains: `www.optikalbahari.com` (primary) + apex `optikalbahari.com` (redirect/alias as chosen).
   - Environment split: `staging` (preview) + `production`.
2. Align runtime config (repo currently mixed):
   - `astro.config.mjs` now uses `@astrojs/node` + local sqlite (`file:./data.db`) + local storage (`./uploads`) — dev only.
   - `cloudflare.config.ts` + `src/worker.ts` exist for Cloudflare worker runtime (`@emdash-cms/cloudflare/worker`).
   - Deployment path confirmed: Cloudflare Workers with Astro Cloudflare adapter and EmDash D1/R2 adapters. Keep the old Pages project attached to production domains until Stage 7.
3. Provision Cloudflare resources/bindings (names from `cloudflare.config.ts`, rename if needed):
   - D1 database: binding `DB` (`env.DB`) — create DB, run EmDash migrations, record DB name/id.
   - R2 bucket: binding `MEDIA` (`env.MEDIA`) — create bucket for uploads/media.
   - Durable Object: binding `EMDASH_ROOMS` (`env.EMDASH_ROOMS`) class `EmDashRoom` (SQLite-backed DO export already configured).
   - Optional: `LOADER` Worker Loader binding only on paid plan if sandboxed plugins needed.
   - Scheduled trigger: `* * * * *` (already configured) — confirm enabled.
   - Worker limits: current config comments note site import/export needs Workers Paid CPU headroom; set `limits.cpuMs` if large transfers fail.
4. Configure secrets/env vars (do not commit): EmDash auth/admin secrets, session/encryption keys, site URL/base URL, Cloudinary/public asset config, any API tokens used by importer, and Cloudflare account/project vars in CI.
5. Deploy staging first (wrangler/CF CI), run full Stage 6 audit on staging URL.
6. Run importer against prod EmDash.
7. Smoke test on `*.workers.dev` / `*.pages.dev` prod deployment.
8. Lower DNS TTL in advance (if applicable).
9. Switch domain `www.optikalbahari.com` / apex to new Cloudflare deployment.
10. Purge CDN cache if needed.
11. Verify live domain with same parity script.

**Validation**
- Immediate: home + top 20 URLs return 200; SSL valid; redirects work.
- `curl -sI https://www.optikalbahari.com/sitemap.xml` 200; `sitemap-images.xml`, `llms.txt`, `llms-full.txt`, sample `/slug/index.md` also 200.
- Spot-check OG/JSON-LD on live top pages (view-source/Rich Results).
- GSC URL Inspection for 5 top URLs shows correct canonical/fetch.
- Submit sitemaps in GSC/Bing.
- 404 log watch (Cloudflare analytics/logs) for first 24-72h; fix any miss as redirect.

**Exit criteria**
- Live parity checks pass.
- No critical 404 spike.

**Rollback**
- Reattach domain to old Jekyll Pages deployment (fastest).
- Keep importer/map to re-run after fix.

## Stage 8 — Post-cutover monitoring & decommission
**Goal:** confirm rank safety, then retire old stack.

**Outputs (checklist)**
- [ ] 14-day monitoring log created (`migration/post-cutover-monitoring.md`).
- [ ] 404/redirect fixes logged and applied.
- [ ] GSC/Bing status snapshots saved.
- [ ] Final DB/content backup/export saved.
- [ ] Jekyll project archived (not deleted) with rollback notes.

**Actions**
1. Monitor 14 days: GSC coverage, indexing, CWV, 404s, top queries/pages clicks.
2. Patch redirects for any discovered 404.
3. After stable window: archive Jekyll repo/project, keep final content export/DB backup.

**Validation**
- GSC: no sustained rise in "Not found (404)" for migrated URLs.
- Top landing pages retain impressions/click trend (normal variance only).
- No redirect loops/chains introduced.

**Exit criteria**
- 14-day stability report green; old system archived (not deleted).

**Rollback (during window):** domain back to Jekyll; keep EmDash prod for diagnosis.

## Deployment details (confirm before Stage 7)

Confirmed decisions:
- Cloudflare account owner: `gerryleonugroho@gmail.com` (Cloudflare MCP connected).
- EmDash Worker name: `optikalbahari-emdash` (already deployed on `workers.dev`; preserve this exact name). `optikalbahari-emdashcms` is the D1/R2 resource naming prefix, not the deployed Worker name.
- Domain: use existing `www.optikalbahari.com` as primary; apex `optikalbahari.com` redirect (use existing Cloudflare zone/DNS).
- D1/R2: created via Cloudflare MCP (see `migration/deploy-record.md`).
- Local deploy auth: Cloudflare CLI login has not been confirmed in the agent shell. Use `cf auth login` for an interactive local deploy. For future GitHub Actions deployment, create a narrowly scoped Cloudflare API token and store it only as a repository secret; never commit the token.
- Plan/limits: **Free plan for trial now**. Do not enable paid-only `LOADER`/high `cpuMs`; expect site import/export limits on Free (10ms CPU) — use staged/small imports or run on paid later if needed.

Known from repo / Cloudflare API (current):
- `cloudflare.config.ts`:
  - worker name: `optikalbahari-emdash` (already deployed; do not rename during migration).
  - entrypoint: `./src/worker.ts`.
  - compatibility date: `2026-02-24`; `nodejs_compat` enabled.
  - D1 binding `DB` -> `optikalbahari-emdashcms`.
  - R2 binding `MEDIA` -> `optikalbahari-emdashcms-media`.
  - DO binding `EMDASH_ROOMS` -> `EmDashRoom` (SQLite storage).
  - KV binding `SESSION` already configured.
  - scheduled trigger: `* * * * *`.
- `src/worker.ts` re-exports `EmDashWorker`, `EmDashRoom`, `EmDashRoomSite`, and `PluginBridge` from `@emdash-cms/cloudflare/worker`.
- `astro.config.mjs` keeps Node + SQLite + local storage for local development. `DEPLOY_TARGET=cloudflare` selects `@astrojs/cloudflare` and EmDash D1/R2 adapters mapped to `DB` and `MEDIA`.
- Cloudflare API confirms the existing `optikalbahari` Pages project remains connected to `leonism/OptikalBahari` (Jekyll) and retains `www.optikalbahari.com`, apex, dev, and staging hostnames. Keep this project/domain mapping unchanged until Stage 7.
- The existing EmDash Worker is deployed separately at its `workers.dev` hostname and does not currently own production custom domains, but it uses the production-named D1/R2 resources. Do not use it for preview deployments; provision isolated staging resources first. No production domain changes in Stage 4.
- The `cf` CLI (not Wrangler) is the deploy tool for `cloudflare.config.ts` with `@astrojs/cloudflare` 15. No Wrangler config file is required.

Recorded / still pending:
- [x] Cloudflare account ID: `281c94c282b3dbbc3feaaf8705972800` (zone `optikalbahari.com` `282fc5cbf98272b2c4576148089d3d70`).
- [x] D1 prod: `optikalbahari-emdashcms` (`f113a341-19e1-4548-9661-8f06141d6199`, APAC).
- [x] R2 prod: `optikalbahari-emdashcms-media` (APAC, default jurisdiction).
- [x] Preview KV namespace provisioned: `optikalbahari-emdash-preview-session` (`0fdc8dd438f04dd29acd8b36518c14e6`).
- [x] Preview D1/R2 and KV resources provisioned separately from production.
- [ ] Preview Worker deployment completed and live HTTP checks captured. Never reuse production resources for pre-cutover validation.
- [ ] Cloudflare deployment credential configured for the chosen operator path (interactive `cf auth login` locally, or a narrowly scoped API token in CI secrets); never store secret values in the repository.
- [ ] Secrets/env set: EmDash session/encryption/auth secrets, admin bootstrap, site public URL `https://www.optikalbahari.com`, importer token, analytics/Cloudinary keys as needed.
- [ ] DNS/domain mapping confirmed in existing zone (www primary, apex redirect).

Deploy command path (after config aligned):
- Local dev: `npm run dev` (node/sqlite).
- Preview deployment: `npm run build:cf:preview && cf deploy --prebuilt --mode preview`. This selects separate preview Worker/D1/R2/KV resources; the first deploy provisions D1/R2 by their configured names.
- Workers deploy: `cf deploy --prebuilt` after `npm run build:cf` and only after the intended environment bindings are selected. Authenticate with `cf auth login`; do not use `wrangler deploy` for this `cloudflare.config.ts` project.
- Post-deploy: run EmDash migrations, then content importer, then parity checks.

## Run order / operator checklist
- [x] Stage 0 done, artifacts committed in `migration/` (except secrets) (artifacts exist; commit/PR pending)
- [x] Stage 1 pass (build/typecheck pass, seed applied, sample page+post route 200)
- [x] Stage 2 pass (build/typecheck pass; sitemap/robots/llms/feed/md endpoints 200; OG/JSON-LD wired)
- [x] Stage 3 pass (tailwind build, no bootstrap in src, templates branded, screenshots captured)
- [ ] Stage 4 pass
- [ ] Stage 5 pass
- [ ] Stage 6 pass (go/no-go)
- [ ] Stage 7 cutover
- [ ] Stage 8 monitor
