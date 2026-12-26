# Stage 5 and Stage 6 implementation notes

## Stage 5: content and media migration

The migration pipeline is split into a deterministic plan and an explicitly authorized write phase.

### Prerequisites

- Clone the legacy source repository beside this repository, or set `SOURCE_DIR` to its local checkout.
- Confirm `migration/inventory.csv` source paths resolve. Some historical inventory paths may contain leading whitespace; the importer trims paths but the source inventory should still be checked against the checkout.
- Ensure the preview EmDash site has completed first-run setup and its schema is seeded.
- Create a narrowly scoped EmDash Admin personal access token with content read/write/publish, taxonomy read/write, and `schema:manage` permissions (the importer provisions the hidden reviews collection and fields). Never store it in Git.
- Keep the target URL on the isolated preview Worker, never production.

### Safe workflow

1. `node scripts/import-jekyll-to-emdash.mjs` creates a dry-run `migration/import-plan.json`, `migration/import-report.json`, and a normalized review-data snapshot. It performs no network writes.
2. Review every failed source and every unresolved Liquid include. Do not proceed with a partial plan.
3. `node scripts/prepare-stage5-artifacts.mjs` derives the SEO, Cloudinary, and image review CSVs from the plan.
4. Validate the Cloudinary public-ID and transformation mapping before treating generated image URLs as production-ready. No image bytes are copied; existing external asset URLs are intended to remain external.
5. Only after a complete reviewed plan, set `EMDASH_URL` to the preview URL and `EMDASH_TOKEN` in the shell environment, then run `node scripts/import-jekyll-to-emdash.mjs --apply`. If the preview is protected by Cloudflare Access, also set `CF_ACCESS_CLIENT_ID` and `CF_ACCESS_CLIENT_SECRET`; the importer forwards these headers only to `EMDASH_URL`. Add `--publish` only when the preview content is ready to be publicly visible on that isolated preview host.
6. The importer never deletes content. It uses `legacy_path` as its stable match key, writes pages/posts, creates missing category/tag terms, reconciles term assignments, and records IDs in `migration/content-map.json`.

### Known constraints to close before Stage 5 can pass

- All 97 source records resolve to the seeded `Optikal Bahari` byline. The importer assigns that byline through the content API using the expected-current-list concurrency guard; verify the resulting bylines after preview import.
- The source uses Liquid includes, HTML card wrappers, and a Cloudinary Jekyll filter. The importer converts the known Cloudinary card-image include and removes known home-card includes. Known source patterns are converted to static internal links, inventory-backed category links, or removed presentation placeholders. Any remaining Liquid expression is a hard preflight failure, not silently imported. The 97-record CI dry-run now passes with zero unresolved Liquid tokens.
- The generated Cloudinary URL convention must be checked against live image responses before import.
- The importer preserves the source date in `published_at_override`. It does not attempt to forge EmDash system timestamps. Publication dates must be reconciled through a supported EmDash workflow before the date-parity gate is signed off.
- The source review JSON is normalized into `migration/reviews-import.json`, with a hidden `reviews` collection schema in `migration/reviews-collection-schema.json`. The importer creates any missing schema fields, imports all review records idempotently, and the `testimoni` route renders 12 records per page with source links and owner responses. Preview import and rendering verification are still required.
- The GSC export remains missing. It is not safe to claim top-URL coverage until the real Search Console export is supplied.

## Stage 6: preview parity audit

Run `node scripts/audit-stage6-preview.mjs` with `PREVIEW_URL` set to the isolated preview Worker. For Cloudflare Access protected preview, provide `CF_ACCESS_CLIENT_ID` and `CF_ACCESS_CLIENT_SECRET` as environment variables. Do not commit them or print them in CI logs.

The auditor writes:
- `migration/url-audit.csv`
- `migration/redirect-audit.csv`
- `migration/broken-links-images.csv` (internal links plus external images)
- `migration/parity-report.md`

The first pass checks every row in `migration/url-map.csv`, required SEO/agent endpoints, redirect responses, and Cloudinary image URLs found in preview HTML. It is an automated gate, not a substitute for manual visual review, Search Console top-page review, Rich Results validation, and form/mobile QA.

## Safety

- All remote writes must target the preview Worker and preview D1 only.
- Do not run the importer with a production URL or production token.
- No production DNS, Pages project, production Worker, production D1/R2, or `main` changes are part of Stages 5 and 6.
- Keep the old Jekyll deployment available for rollback.


## Verified offline preflight

GitHub Actions run for commit `214c2097f307c30ec8117608e60506a3e277f0ad` passed:
- 97 planned records, 30 posts and 67 pages.
- 0 failed source files.
- 0 unresolved Liquid tokens.
- Typecheck, production build, preview build, all three migration script syntax checks, and Stage 4 parity checks passed.

This does not mean the records are already in EmDash. No API write was made, and all staging gates remain.


## CI deployment corrections (2026-12-26)

- Preview Worker builds must use the Stage 4 preview configuration that omits the `EMDASH_ROOMS` Durable Object binding and `EmDashRoom` export. The local development/admin server remains independent and may still use its normal local runtime behavior.
- The Cloudflare production Worker Build integration's PR-preview authentication reference was refreshed to an active Workers Builds token. The production trigger remains restricted to `main`; its deploy command and production Worker resources are unchanged.
- The previous preview failure was Cloudflare API error 10061 (Durable Object class not exported by the preview script). The corrected config is committed; the refreshed preview build is being verified separately.
