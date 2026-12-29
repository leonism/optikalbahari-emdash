# Stage 5 and 6 execution runbook

> Current architecture (2026-12-27): one Worker identity (optikalbahari-emdash), one D1 (optikalbahari-emdashcms, f113a341-19e1-4548-9661-8f06141d6199), and one R2 bucket (optikalbahari-emdashcms-media). Cloudflare branch Previews are versions of the same Worker and share the same D1/R2 bindings. There is no isolated preview database. Astro sessions are enabled so EmDash admin sign-in and PAT creation can work. The latest successful Preview build confirms the `SESSION` KV binding is provisioned from the existing namespace. Do not add a Durable Object.

## Stage 5: content and media migration

### Current dry-run evidence

- Baseline media run: GitHub Actions run 52076146403, artifact 17962746444, source commit b9147b0c395039354af07fd64859fa67e0fd137e. It preceded approval of the 50-photo omission policy. The retained artifact confirms 1,561 passing URLs and exactly 50 approved photo omissions; replaying the updated offline audit conditions against it yields all 12 checks passing.

- GitHub Actions run 52073850808 completed successfully for PR #9 and retained artifact optikalbahari-stage5-stage6-preflight (artifact ID 17961767193).
- The reviewed dry-run prepared 97 content records (30 posts, 67 pages) and all 515 review records, including two display exclusions. Their 565 media references comprise 515 reviewer avatars and 50 customer review photos.
- Content dry-run: 97 prepared, 0 failed, 0 blocked, 0 slug collisions. The full media check covers 1,611 references across 838 unique URLs: 1,561 pass and the 50 inaccessible customer review-photo URLs under `lh3.googleusercontent.com/grass-cs/` are explicitly marked `omitted_approved_http_403` per user approval. All 1,046 content images and 515 reviewer avatars pass. The importer records all 50 omitted URLs and retains all 515 reviews. Cloudinary URLs remain external; there is no bulk R2 re-upload.
- The contact page WhatsApp form is implemented by src/components/WhatsAppContactForm.astro and rendered by src/pages/[slug].astro. The importer treats the matching legacy script/form as an intentional Astro replacement rather than an unresolved conversion diagnostic.
- Static Liquid includes and dynamic post listings are explicit conversion transformations, not silently dropped content. Review their output in the retained artifact before any write.

### Latest non-mutating D1 export

- Database: optikalbahari-emdashcms (f113a341-19e1-4548-9661-8f06141d6199).
- Cloudflare D1 export status: complete.
- Export file: f113a341-19e1-4548-9661-8f06141d6199-00000015-00000000-0000514e-bd9d0d932d750a9bc090f9726a1f43b2.sql.
- Export bookmark: 00000015-00000000-0000514e-bd9d0d932d750a9bc090f9726a1f43b2.
- Read-only row-count snapshot at export time: ec_pages 2, ec_posts 9, users 2, media 7, taxonomies 18, _emdash_migrations 0, _emdash_migrations_lock 0. The D1 export API reported completion; a separately retained local/off-account copy has not been verified.

### Runtime migration discovery

- Early Preview smoke requests ran with EmDash default runtime migration mode `auto` and inserted `001_initial` into `_emdash_migrations` (`2026-12-27T10:24:37.892Z`) plus the `_emdash_migrations_lock` row (`is_locked=0`).
- Current read-only check confirms `_emdash_migrations` has only `001_initial`; content counts remain `ec_posts` 9, `ec_pages` 2, `media` 7.
- Remote schema has 88 tables and already includes `media.status`, but lacks local FTS tables and 79 indexes. This leaves the migration state inconsistent.
- Cloudflare builds now set `migrations: { runtime: "manual" }` in `astro.config.mjs`, so Preview runtime requests do not check or apply migrations and do not write shared D1.
- Do not hand-edit `_emdash_migrations`. Before Stage 5 writes, obtain explicit shared-D1 authorization, create a fresh D1 export, review the EmDash 1.8.0 migration manifest, and use the supported `emdash migrate` command to reconcile the schema and migration record.

### Write boundary and blockers

- Do not apply schema migrations or import content yet. The single D1 is also bound to the deployed base Worker. A write through the branch Preview would therefore change the database used by that deployed Worker. That crosses the current production-protected boundary.
- To proceed with writes, either the architecture must be revised to provide a genuinely isolated staging D1, or the user must separately authorize writes to this shared D1 after reviewing the impact. The prior dev/staging authorization does not override the explicit production boundary.
- EMDASH_TOKEN is not configured. A Personal Access Token cannot be invented. EmDash stores signed-in users in Astro sessions; Astro sessions have been re-enabled in `astro.config.mjs`. After a successful Preview deployment, sign in to EmDash and create the PAT, then configure it as `EMDASH_TOKEN` only in the migration execution environment.
- No emdash migrate, content importer --apply, or review importer --apply command has been run. The database remains unchanged by this work.
- User approved importing all 515 review records and their working reviewer avatars while omitting only the 50 inaccessible customer review photos. The importer records the omission count and exact URLs; the Stage 6 offline audit accepts only exactly 50 `review_photo` omissions from the approved Google `grass-cs` URL prefix. Do not omit review records or reviewer avatars.

### Safe repeatable preflight commands

```sh
npm ci
npm run migration:verify
npm run migration:prepare -- --source ../optikalbahari --check-images
npm run migration:audit:offline
```

These commands are dry-run/offline checks only. Do not run npm run migration:staging until the D1 write boundary and EMDASH_TOKEN are resolved.

## Stage 6: SEO and URL parity audit

### Offline evidence

- The Stage 6 offline report covers 97 content records, 109 URL mappings (108 legacy mappings plus one GSC-observed supplemental alias), 515 reviews, 1,046 image references and 273 unique image URLs. No broken image references or duplicate slugs were found.
- The SEO sample contains 23 old canonical differences, but all 23 were checked through current GSC URL Inspection. Nineteen are indexed and two crawled-not-indexed; all 21 report user and Google canonicals matching the current URL. Two are unknown to Google and return no canonical. No live canonical mismatch was found; the old sample is stale baseline evidence and is retained in legacy-canonical-baseline-review.csv.
- The Google Search Console top-pages export is captured in migration/gsc-top-urls.csv from sc-domain:optikalbahari.com for 2026-09-24 through 2026-12-23, settled through 2026-12-25. It contains 90 URLs and represents 786 clicks and 75,818 impressions.
- Five GSC rows are special routes (/, /404, /posts/, and /posts/page/2/ through /posts/page/4/). One content URL, /8-merk-frame-kacamata-terkenal-dunia/, is not in the frozen URL map and is listed in stage6-offline-output/gsc-url-review.csv for manual redirect/canonical review. URL Inspection currently reports that alias as unknown to Google.

### Authenticated live audit

- scripts/audit-stage6-preview.mjs checks URL mappings, redirects, metadata/canonicals, sitemap coverage, same-origin links, images and SEO fields.
- It requires a preview-scoped Cloudflare Access service token (CF_ACCESS_CLIENT_ID and CF_ACCESS_CLIENT_SECRET). The current Preview Build trigger has no environment variables configured, and Cloudflare Access gates the Preview. No account-wide Access policy will be weakened to bypass this.
- Run the authenticated audit only after access is provided and after Stage 5 import is legitimately complete. Preserve url-audit.csv, redirect-audit.csv, broken-links-images.csv, parity-report.json, parity-report.md, and the rendered SEO diff.

## Safety boundary

- Do not write to the shared D1 or R2 under the current authorization.
- Do not modify the deployed base Worker, production bindings, DNS, custom domains, Pages settings, or production content.
- Do not create new API tokens or Access service tokens on the user's behalf. Request only the minimum missing access if the user chooses to proceed.
- Stages 7 and 8 remain locked pending separate production authorization and a real production cutover.
