# Architecture decision update (2026-12-27)

This decision supersedes older plan text below that describes separate preview resources and optional runtime bindings.

- Use only Worker `optikalbahari-emdash`.
- Use only D1 database `optikalbahari-emdashcms` and R2 bucket `optikalbahari-emdashcms-media`.
- Keep the initial runtime minimal: D1 binding `DB` and R2 binding `MEDIA` only. Do not provision or bind Durable Objects, KV namespaces, Worker Loader, or other optional services for this kickoff.
- Cloudflare Worker Previews provide branch-specific preview URLs from the existing Worker identity. Do not create a second preview Worker or second D1/R2 resources.
- Local development uses Cloudflare remote D1/R2 bindings (`dev: { remote: true }`) to match the runtime resource layout.
- PR CI is build, static verification, and dry-run only. It must not automatically apply D1 migrations or import content.
- The D1 database is shared by the deployed Worker and preview runtimes. Before any schema migration or content import, create and verify a fresh D1 export, review the exact migration/import plan, and execute it as a separately controlled operation.
- No production Worker deployment, custom-domain change, DNS change, or production cutover is authorized by this plan. The old Jekyll Pages project remains the production website until Stage 7 is separately authorized.
- The currently deployed base Worker may still show bindings from its last deployment. Source configuration changes do not alter the live Worker until a deployment; do not deploy to the base Worker as part of Stages 4 or 5.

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
**Goal:** preserve legacy Cloudflare edge and SSR behavior in a branch-specific Worker Preview without changing production.

**Outputs (checklist)**
- [x] `public/_redirects` remains byte-identical to the legacy source snapshot.
- [x] `public/_headers` and static parity assets are present; required `.well-known`, Google verification, favicon, `llms.txt`, and `llms-full.txt` are covered by the parity script.
- [x] Service-worker decision documented: do not ship the legacy Workbox service worker because it could cache obsolete Jekyll routes/assets.
- [x] Astro Cloudflare adapter and EmDash adapters are wired to the single Worker, D1 binding `DB`, and R2 binding `MEDIA`.
- [x] Initial runtime configuration omits `EMDASH_ROOMS`, `EmDashRoom`, `SESSION`, and all KV bindings. Single-editor mode is intentional; session-backed admin authentication may remain unavailable until session storage is deliberately reintroduced.
- [x] GitHub Actions build validation passes for typecheck, Cloudflare build, preview build, redirect/static parity, and Stage 5/6 tooling contracts.
- [x] Current `dev` branch Worker Preview is deployed; exact URL, deployment ID, and commit are recorded in `migration/stage4-deploy-notes.md` (2026-12-27).
- [ ] Authenticated preview HTTP evidence is captured for SSR redirects, security/cache headers, Markdown content negotiation, static MIME types, sitemap/robots/LLM files, and `br`/`gzip` compression.
- [ ] Preview evidence confirms hashed CSS/JS assets are immutable and HTML responses use the intended revalidation policy.
- [ ] Preview deployment configuration is confirmed to contain only the intended D1/R2 application bindings, with no KV or Durable Object bindings.

**Actions**
1. Run `npm run typecheck`, `npm run build:cf`, `npm run build:cf:preview`, `node scripts/verify-stage4-parity.mjs`, and `npm run migration:verify`. The current `dev` commit has a successful Stage 4 validation run; keep this as build evidence, not live-runtime evidence.
2. Deploy a branch-specific Worker Preview through the existing Cloudflare Workers Builds/Preview integration. Do not run `cf deploy` against the base Worker and do not change `main`, production Worker settings, Pages, DNS, or custom domains.
3. Record the exact preview URL, source commit, deployment ID, and deployed binding inventory in `migration/stage4-deploy-notes.md`.
4. Run `scripts/verify-stage4-preview.mjs` against that exact URL. Supply preview-scoped Cloudflare Access service-token credentials through the approved CI secret channel if Access protects the preview. Never weaken the account-wide Access policy to make the test pass.
5. If the preview is blocked by Access and credentials are unavailable, report that as an external validation blocker. Do not mark Stage 4 complete based only on a successful build.
6. Capture and retain response headers/status evidence for homepage HTML, robots, both sitemaps, `llms.txt`, `llms-full.txt`, representative `.well-known` files, Markdown responses, exact/wildcard redirects, CSS, and JS.

**Validation**
- `npm run typecheck`, `npm run build:cf`, `npm run build:cf:preview`, `node scripts/verify-stage4-parity.mjs`, and `npm run migration:verify` pass in GitHub Actions.
- `public/_redirects` equals `migration/redirects-source.txt` byte-for-byte; representative exact and wildcard redirects return one 301 to the expected destination on the preview.
- SSR HTML returns the agreed security headers, preview `X-Robots-Tag: noindex`, and `Cache-Control: public, max-age=0, must-revalidate` (or a documented equivalent).
- Markdown content negotiation returns `text/markdown`, `Vary: Accept`, and `X-Markdown-Tokens: true`.
- Static `.well-known` endpoints return 200 with their expected MIME types; sitemap XML is valid; robots and LLM files are reachable.
- HTML/CSS/JS return Brotli or gzip where supported; fingerprinted CSS/JS return immutable cache headers.
- Preview binding inventory has D1 `DB` and R2 `MEDIA` only. No KV, Durable Object, production custom-domain, or DNS changes are introduced.

**Exit criteria**
- All build/static checks pass and the deployed branch Preview passes the complete HTTP smoke test with retained evidence.
- No production Worker or production domain changes are needed to satisfy Stage 4.

**Rollback:** disable/retire only the branch Preview deployment; keep the legacy Pages production site and base Worker untouched.

## Stage 5 — Content & media migration (idempotent)
**Goal:** import the source pages, posts, taxonomies, bylines, and review records into EmDash using the approved single D1/R2 architecture, while preserving Cloudinary image URLs.

**Outputs (checklist)**
- [x] `scripts/import-jekyll-to-emdash.mjs` exists with dry-run default, explicit apply guard, source frontmatter parsing, Liquid/include handling, Markdown conversion, Cloudinary URL preservation, and read-before-update concurrency.
- [x] Taxonomy source inventory and idempotent term creation logic are implemented.
- [x] Source-backed dry-run tooling accounts for 97 content entries (30 posts and 67 pages); prior preflight reported zero source read failures and zero conversion blockers. Re-run and retain current-commit evidence before applying.
- [x] Cloudinary image preflight tooling checks existing external image URLs; no bulk image re-upload to R2 is intended.
- [x] Review import schema and importer are implemented for 515 source records, including the two legacy display exclusions.
- [x] Editorial byline finalization logic is implemented for all 97 content entries.
- [x] Latest source dry-run artifact is generated from the current PR branch and reviewed: 97/97 entries, zero failed or blocked conversions, no slug collisions, and zero broken image checks. The legacy contact form/script is covered by the dedicated Astro WhatsAppContactForm component; only known static-include and dynamic-listing transformations remain.
- [x] Fresh D1 export completed through the Cloudflare D1 export API; export filename, bookmark, and read-only table counts are recorded in migration/stage5-6-runbook.md.
- [ ] EmDash 1.8.0 schema migration manifest is reviewed and the supported migration command is applied. BLOCKED: the single D1 is shared with the deployed base Worker and remains inside the production-protected boundary; no schema/content writes until a genuinely isolated staging D1 is approved or the user separately authorizes writes to this shared database.
- [ ] `emdash migrate --check` confirms the database is at the expected manifest fingerprint; migration report is retained.
- [ ] Required category/tag terms and content associations are applied and verified.
- [ ] All 30 posts and 67 pages are imported idempotently; the second run creates no duplicates and skips unchanged records.
- [ ] All 97 pages/posts have the intended editorial byline and retain original author labels in `author_name`.
- [ ] All 515 reviews are imported into the hidden, non-routable collection; displayable reviews are published and the two excluded records remain unpublished.
- [ ] Import reports show zero failed records, zero unresolved blockers, correct totals, and stable source-to-EmDash ID mappings.
- [ ] Cloudinary URL checks pass and representative rendered content confirms image URLs, alt text, and link titles are preserved.

**Actions**
1. Run `.github/workflows/stage5-preflight.yml` against the current branch. It checks out the public Jekyll source read-only and uploads dry-run manifests; it must not write to D1 or EmDash.
2. Review the generated diagnostics and fix every unsupported Liquid/form/script block, unreadable source, duplicate slug, or taxonomy/byline issue before any apply operation.
3. Reconcile the actual deployment topology: branch previews and the deployed base Worker share the single D1 database. Therefore this is not an isolated preview database. Treat schema/content writes as shared-D1 operations, not disposable staging writes.
4. Before applying, create a fresh D1 export and verify the export completed. Confirm the target database ID/name and reviewed migration fingerprint. Keep the backup reference and operation report.
5. Apply EmDash's supported migration manifest to the shared D1 only through an explicit, auditable operation. Do not hand-edit `_emdash_migrations` or bypass EmDash's migration lock. Run `emdash migrate --check` immediately afterward.
6. Obtain an EmDash Personal Access Token from the authenticated EmDash admin's API Tokens settings. Store it only as the GitHub Actions secret `EMDASH_TOKEN`; do not paste it into chat, commit it, or put it in a workflow log. `EMDASH_TOKEN` is an API bearer token, not `EMDASH_ENCRYPTION_KEY`.
7. If the EmDash API token is not available, stop before content/taxonomy/byline/review writes. Do not substitute the encryption key, Cloudflare token, or admin password.
8. With the token present, run the idempotent content importer against the approved EmDash Worker Preview URL with `--apply --confirm-staging`, after confirming its API writes target the intended shared D1. Existing entries must be read before update and optimistic revision tokens must be used.
9. Apply taxonomy terms before associating content. Preserve source dates, author labels, canonical paths, SEO fields, image alts, and link titles; do not invent content or metadata.
10. Run the reviews importer after pages/posts. Verify all 515 stable source IDs, publish only displayable records, keep the two exclusions unpublished, and confirm byline assignments.
11. Re-run the importers in dry-run mode and compare reports. Verify no duplicate creates and no unexpected updates. Retain all manifests, maps, and reports as migration evidence.

**Validation**
- Current dry-run covers all 30 posts and 67 pages with zero read failures, slug collisions, conversion blockers, or unresolved diagnostics.
- Migration manifest fingerprint matches the reviewed expected fingerprint; `emdash migrate --check` passes after migration.
- Content totals equal 30 posts and 67 pages; taxonomy term counts and associations match the source plan.
- Re-running the importer creates zero duplicates; unchanged records are skipped and all updates use optimistic concurrency.
- All 97 editorial bylines and original `author_name` values are verified.
- All 515 review records are present; exactly the two flagged legacy exclusions remain unpublished.
- All Cloudinary image URLs return 200 (HEAD with GET fallback); representative pages preserve images, alt text, and link titles.
- Generated import reports show zero failed records and every source record has a resolved target ID or an explicitly documented approved exclusion.

**Exit criteria**
- All 97 pages/posts and all 515 reviews are imported or explicitly accounted for; taxonomies/bylines are verified; image checks pass; clean idempotent rerun evidence is retained.
- If the EmDash API token is unavailable, Stage 5 remains explicitly blocked at the apply boundary. Dry-run success alone is not completion.

**Rollback:** stop further writes; retain the verified D1 export and importer manifests. Do not reset or recreate the shared database. Correct forward using the idempotent importer and a reviewed recovery plan; never modify production custom domains or deploy `main` as part of this stage.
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
- [x] Top 90 landing-page URLs exported from sc-domain:optikalbahari.com for 2026-09-24 through 2026-12-23 and included in the offline audit (786 clicks, 75,818 impressions; data settled through 2026-12-25).
- [ ] Manually review the 23 canonical-path differences and the one unmapped GSC content URL (/8-merk-frame-kacamata-terkenal-dunia/); /, /404, /posts/, and /posts/page/2/ through /posts/page/4/ are tracked as special routes, not content records.
- [ ] Top GSC/manual QA checklist completed.

**Actions**
1. Complete the preview-scoped Cloudflare Access service-token secret configuration and pass the authenticated Stage 4 smoke test. Do not change the account-wide `All Workers` Access policy.
2. The branch Preview shares the single D1 database with the deployed base Worker. Do not run content/schema writes while this shared database remains within the production-protected boundary; obtain explicit authorization or establish a genuinely isolated staging database under a revised architecture decision.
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
- [ ] D1/R2 bindings created and mapped; no optional KV or Durable Object resources are required for the initial architecture.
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
   - Environment split: branch-specific Worker Preview for validation; production remains on the legacy Jekyll Pages project until Stage 7.
2. Align runtime config (repo currently mixed):
   - `astro.config.mjs` now uses `@astrojs/node` + local sqlite (`file:./data.db`) + local storage (`./uploads`) — dev only.
   - `cloudflare.config.ts` + `src/worker.ts` exist for Cloudflare worker runtime (`@emdash-cms/cloudflare/worker`).
   - Deployment path confirmed: Cloudflare Workers with Astro Cloudflare adapter and EmDash D1/R2 adapters. Keep the old Pages project attached to production domains until Stage 7.
3. Provision Cloudflare resources/bindings (names from `cloudflare.config.ts`, rename if needed):
   - D1 database: binding `DB` (`env.DB`) — create DB, run EmDash migrations, record DB name/id.
   - R2 bucket: binding `MEDIA` (`env.MEDIA`) — create bucket for uploads/media.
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
  - No KV binding or Durable Object binding is configured in the current source tree.
  - scheduled trigger: `* * * * *`.
- `src/worker.ts` re-exports `EmDashWorker`, `EmDashRoom`, `EmDashRoomSite`, and `PluginBridge` from `@emdash-cms/cloudflare/worker`.
- `astro.config.mjs` keeps Node + SQLite + local storage for local development. `DEPLOY_TARGET=cloudflare` selects `@astrojs/cloudflare` and EmDash D1/R2 adapters mapped to `DB` and `MEDIA`.
- Cloudflare API confirms the existing `optikalbahari` Pages project remains connected to `leonism/OptikalBahari` (Jekyll) and retains `www.optikalbahari.com`, apex, dev, and staging hostnames. Keep this project/domain mapping unchanged until Stage 7.
- The existing base EmDash Worker is deployed at its `workers.dev` hostname and uses the shared D1/R2 resources. Cloudflare's last observed deployed version still had the former `EMDASH_ROOMS` and `SESSION` bindings; those are not removed from the live Worker until a separately authorized deployment. Do not deploy the base Worker or change production domains as part of Stages 4/5.
- The `cf` CLI (not Wrangler) is the deploy tool for `cloudflare.config.ts` with `@astrojs/cloudflare` 15. No Wrangler config file is required.

Recorded / still pending:
- [x] Cloudflare account ID: `281c94c282b3dbbc3feaaf8705972800` (zone `optikalbahari.com` `282fc5cbf98272b2c4576148089d3d70`).
- [x] D1 prod: `optikalbahari-emdashcms` (`f113a341-19e1-4548-9661-8f06141d6199`, APAC).
- [x] R2 prod: `optikalbahari-emdashcms-media` (APAC, default jurisdiction).
- [x] Obsolete empty preview-only D1/R2/KV resources were deleted after confirming they were not needed by the single-Worker architecture.
- [ ] Preview Worker deployment completed and live HTTP checks captured. Never reuse production resources for pre-cutover validation.
- [ ] Cloudflare deployment credential configured for the chosen operator path (interactive `cf auth login` locally, or a narrowly scoped API token in CI secrets); never store secret values in the repository.
- [ ] Secrets/env set: EmDash session/encryption/auth secrets, admin bootstrap, site public URL `https://www.optikalbahari.com`, importer token, analytics/Cloudinary keys as needed.
- [ ] DNS/domain mapping confirmed in existing zone (www primary, apex redirect).

Deploy command path (after config aligned):
- Local dev: `npm run dev` (node/sqlite).
- Preview deployment: use the existing Cloudflare Workers Builds/Worker Previews integration for the feature branch. Do not create a separate Worker or database; verify the generated preview URL and bindings before running smoke tests.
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
