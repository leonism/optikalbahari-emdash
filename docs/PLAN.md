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
**Goal:** all content in EmDash, images intact.

**Outputs (checklist)**
- [x] `scripts/import-jekyll-to-emdash.mjs` created (dry-run by default; guarded preview-only REST apply).
- [ ] Taxonomy terms imported.
- [ ] Pages imported.
- [ ] Posts imported.
- [ ] Bylines/authors imported.
- [x] Import report generation implemented (generated when the dry-run is executed).
- [x] Content-map generation implemented for successful apply runs (not yet populated).
- [x] SEO field-map generator created (requires a reviewed import plan).
- [x] Cloudinary URL-map generator created (URL transformation still requires validation).
- [x] Image-check artifact generator created (live checks pending).
- [x] Reviews normalization implemented and verified against the full source checkout (515 records).
- [x] Hidden `reviews` collection schema, 515-record idempotent import plan, and paginated testimonials rendering implemented (preview import/verification pending).
- [x] Hidden EmDash `reviews` collection schema and idempotent 515-record import plan implemented.
- [x] Testimonials page renders imported reviews with pagination, rating summary, reviewer attribution, and owner responses (preview verification pending).

**Actions**
1. Build importer script (`scripts/import-jekyll-to-emdash.mjs`):
   - input: source repo path + EmDash URL/token.
   - reads frontmatter+body.
   - transforms body:
     - Cloudinary include -> image block/markdown image with same URL+alt.
     - Liquid includes (`home-cards-main/benefit/glasses`, etc.) -> explicit EmDash/Astro content blocks or imported equivalent data.
     - Bootstrap card wrappers -> semantic content (headings/paragraphs/images) or Tailwind-safe markup.
     - preserve image `alt` and link `title` attributes (source has many titled links).
     - internal links `/foo/` and `/foo/index.md` preserved or normalized with redirects.
   - upsert logic: find by slug; create or update only when checksum changed.
   - writes `migration/import-report.json`.
2. Import taxonomies/terms first.
3. Import pages, then posts (preserve publish dates).
4. Import bylines/authors (`Optikal Bahari`).
5. Handle reviews/testimoni per chosen model (`_data/reviews.json` contains real Google review data: rating, total count, author, text, date, response, address/geo; use for page content and/or AggregateRating/Review JSON-LD, no invented values).
6. Cloudinary handling (no reupload):
   - keep `https://assets.optikalbahari.com/...` URLs unchanged.
   - map frontmatter `background` and in-body Cloudinary includes to EmDash image objects `{src,alt}`.
   - preserve transform params (`dpr_auto,f_auto,q_auto,c_*`, `w_*/h_*`, `e_sharpen`, etc.) unless a tested equivalent is required.
   - record every URL in `migration/cloudinary-url-map.csv` and verify HTTP 200.

**Validation**
- `import-report.json`: 0 failed, counts match inventory.
- Re-run importer: 0 duplicates created (idempotent).
- Spot QA hardest 10 posts (heavy card/include markup): body renders, no raw Liquid (`{%`), no broken images.
- Random 20 URL sample: content title/date/image/body present.
- `npx emdash content list posts --url http://localhost:4321 --json` count == source post count (minus intentional exclusions, documented).
- Image check: extract all image URLs from rendered pages; 0 non-200.

**Exit criteria**
- C6 passes; content counts match inventory.

**Rollback:** reimport into fresh DB/staging; do not touch prod until Stage 7.

## Stage 6 — Preview parity audit
**Goal:** prove no-rank-loss readiness.

**Outputs (checklist)**
- [ ] Preview deployment URL recorded.
- [x] Automated parity-report generator created (execution and pass/fail evidence pending).
- [x] URL-audit CSV generator created (preview run pending).
- [x] Redirect-audit CSV generator created (exact and wildcard source rules).
- [x] Cloudinary image audit CSV generator created (preview run pending).
- [ ] Top GSC/manual QA checklist completed.

**Actions**
1. Deploy preview (Cloudflare preview).
2. Run automated audit:
   - crawl old URL list -> status/canonical/title/desc/h1/og:image.
   - diff against `baseline-live.json`.
   - validate sitemap URLs all 200/canonical.
   - validate redirects.
   - validate image URLs.
3. Manual QA:
   - top 20 GSC pages
   - home, contact, lokasi, periksa-mata-gratis, kacamata-cicilan, testimoni, KJP pages
   - one post per category/tag cluster
   - mobile nav, WhatsApp CTA, forms
   - legacy URL forms with `/index.md` suffix and no-trailing-slash variants
   - `.well-known` endpoints retained by decision.
4. SEO checks: Rich Results test on sample, structured data parse, robots fetch, sitemap submit in GSC staging property if used.

**Validation (pass/fail)**
- 100% old indexed URLs: 200 or intended 301. Zero unexpected 404.
- 100% canonicals match URL map.
- 0 missing meta descriptions on indexable pages.
- OG/Twitter/JSON-LD parity passes on sampled pages (including address/rating/review fields where source has them).
- 0 broken internal links/images on crawled set (all Cloudinary URLs 200).
- `sitemap.xml`, `sitemap-images.xml`, `robots.txt`, `llms.txt`, `llms-full.txt` all 200 and parity-checked.
- Markdown mirror URLs (`/slug/index.md`) return 200 `text/markdown` for sampled pages.
- Sitemap contains all canonical indexable URLs; no non-canonical/noindex URLs.
- HTML/CSS/JS compressed in delivery; build output minified.
- Lighthouse SEO >= 95 on sampled pages (or >= baseline).

**Exit criteria**
- Audit report signed off: `migration/parity-report.md` with all checks green.

**Rollback:** stop; fix on preview only.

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


## Stage 5/6 implementation progress (2026-12-26)

Implementation branch: `codex/stage5-6-content-import-parity`.

- Added `scripts/import-jekyll-to-emdash.mjs`: dry-run first, guarded Bearer-token REST writes, legacy-path idempotency key, known Liquid image/home-card handling, category/tag term creation and reconciliation, import/content map and review snapshot generation.
- Added `scripts/prepare-stage5-artifacts.mjs`: SEO field map, Cloudinary URL map, image-check CSV and artifact summary.
- Added `scripts/audit-stage6-preview.mjs`: URL crawl, exact/wildcard redirect probes, required endpoint checks, Cloudinary image checks, and parity report generation.
- Added `migration/stage5-6-implementation.md` with safe execution instructions and explicit outstanding constraints.
- No remote EmDash content writes have been performed. No production resources were accessed.

**Still blocking Stage 5 exit:** full source checkout dry-run, all Liquid/HTML conversion diagnostics resolved, actual Cloudinary URL verification, preview schema/API contract smoke test, preview verification of the seeded Optikal Bahari byline assignments, publication-date parity, and preview verification of the hidden reviews collection and 515 imported review records. The Search Console top-URL export is also still absent.

**Still blocking Stage 6 exit:** authenticated preview crawl, complete URL and redirect audits, 0 broken images/links, metadata/canonical/sitemap parity, responsive/manual QA, Rich Results validation, and top-URL review. Do not mark Stages 5 or 6 complete until these gates pass.


### Stage 5 dry-run evidence

- GitHub Actions run for commit `214c2097f307c30ec8117608e60506a3e277f0ad` completed successfully.
- Source inventory: **97/97 planned**, comprising **30 posts and 67 pages**.
- Review snapshot: **515/515** records normalized; **425** Cloudinary image references found across post/page content.
- Import preflight failures: **0**.
- Unresolved Liquid tokens after the known include, static-link, category-loop, and loading-skeleton conversions: **0**.
- Stage 5 review artifacts and mapping CSVs were generated in the CI workspace. They were not committed because the review snapshot contains public reviewer names/text and should remain a controlled migration artifact.
- The same CI run passed typecheck, production and isolated-preview Cloudflare builds, migration-tool syntax checks, and the existing Stage 4 parity check (59 redirect rules, 16 static files).

**This is a successful offline import preflight, not a content import.** No EmDash API writes were made. Stage 5 still requires preview API contract verification, content import, byline/date reconciliation, review rendering/model decision, image URL checks, and post-import verification.
