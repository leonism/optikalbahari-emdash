> **Architecture update (2026-12-27):** Use only Worker `optikalbahari-emdash` and D1 `optikalbahari-emdashcms`. Cloudflare Worker Previews provide branch-specific preview URLs. Local development connects to the same D1 through remote bindings. PR CI is dry-run only and must not mutate the shared database. Back up the D1 before any separately approved schema migration or content import. Earlier isolated-preview references below are historical and superseded.

# Stage 5 and 6 execution runbook

## Stage 5: content import

The importer is safe by default. It performs a local dry-run and writes manifests only.

    npm ci
    npm run migration:verify
    npm run migration:prepare -- --source ../optikalbahari --check-images
npm run migration:audit:offline

Expected local source checkout: ../optikalbahari, read-only. The target repository supplies the frozen migration/inventory.csv and migration/cloudinary-assets.csv.

Generated files are written to migration/stage5-output/:

- import-report.json: source counts, conversion blockers, failures and eventual create/update/skip counts.
- content-map.json: source path/URL to target collection and slug.
- seo-field-map.csv: source-to-CMS field mapping.
- seo-diff-sample.csv: source baseline metadata compared with the expected imported SEO fields.
- cloudinary-url-map.csv: featured image URL mapping.
- image-check.csv: all featured/body images awaiting HTTP checks.
- reviews-import.json: all source review records with legacy display exclusions represented explicitly, plus source languages, reviewer metadata and review-photo URLs.
- reviews-import-plan.json: deterministic review slugs, legacy paths, exclusions, and photo-reference counts.
- reviews-import-report.json: dry-run or applied review counts, publication state, byline assignment, and final verification.
- reviews-content-map.json: stable EmDash IDs, slugs, and legacy paths for all imported reviews. The main content-map.json remains the pages/posts array.
- database-migration-report.json: EmDash migration target, lock action, pending/applied state, and final migration check.

The Cloudflare Build runner is ephemeral. After a successful import and live audit, `preview-postdeploy.mjs` emits each generated report as gzip/base64 chunks prefixed with `MIGRATION_ARTIFACT_META` and `MIGRATION_ARTIFACT_CHUNK` in the build logs. Retrieve and restore those files to the migration PR branch before treating Stage 5/6 evidence as complete. Do not assume files written inside the Build runner are committed or durable.
- taxonomy-plan.json: category/tag terms derived from the frozen post inventory.

The GitHub Actions workflow .github/workflows/stage5-preflight.yml runs this dry-run against a read-only checkout of the source repository and retains the output as a 14-day CI artifact. It does not authenticate to EmDash or write content.

### Staging apply

Only after the preflight artifact has zero blocked entries and zero source failures, set:

    export EMDASH_URL="https://optikalbahari-emdash-preview.gerryleonugroho.workers.dev"
    export EMDASH_TOKEN="<scoped-staging-api-token>"
    export CLOUDFLARE_ACCOUNT_ID="281c94c282b3dbbc3feaaf8705972800"
    export CLOUDFLARE_API_TOKEN="<staging-token-with-D1-Edit>"
    export CF_ACCESS_CLIENT_ID="<preview-service-token-client-id>"
    export CF_ACCESS_CLIENT_SECRET="<preview-service-token-client-secret>"

Create an EmDash staging API token with permission to read/write content, publish/unpublish content, manage schema, manage taxonomy, and read/write bylines. Store it as the `EMDASH_TOKEN` secret on the Cloudflare preview Build trigger. Store the Access service-token ID and secret in `CF_ACCESS_CLIENT_ID` and `CF_ACCESS_CLIENT_SECRET`. Do not paste any token values into chat, commit them, or put them in command arguments. The importer converts the Access variables to the EmDash CLI's required header format automatically.

The `CLOUDFLARE_API_TOKEN` must be the existing staging token with D1 Edit permission. The preview Build trigger already has `CLOUDFLARE_ACCOUNT_ID` configured. Do not paste any token values into chat, commit them, or put them in command arguments.

### EmDash core database migrations

`cf previews deploy` generates `.emdash/migrations.json`. The post-deploy runner invokes `scripts/migrate-preview-database.mjs` before the admin and endpoint smoke checks. It uses EmDash's explicit `--d1 954f1451-3eb5-46a2-a756-c1ee6b102998` target rather than a production/preview mode selector, verifies the exact staging account and preview D1 database ID, reads migration status through the EmDash CLI, confirms any lock and applied-migration set remain stable for at least one minute, then uses EmDash's supported `--take-over-lock` operation with the reviewed target fingerprint when pending migrations remain. It uses `--release-lock` only when the stable lock has no pending migrations. It then runs `emdash migrate --check` and writes `database-migration-report.json`.

Never delete rows from _emdash_migrations_lock` or apply migration SQL manually. The EmDash CLI owns this operation.



Then run:

    npm run migration:staging

The staging command runs the content importer first, then imports the 515 Google reviews and assigns the Optikal Bahari editorial byline to all 97 imported pages/posts. The content importer refuses production/custom domains, requires both explicit flags, creates missing taxonomy terms, reads existing entries before writing, skips unchanged content, and uses EmDash revision tokens for updates. It refuses content apply if any conversion blockers or source failures remain.

The reviews importer creates or verifies the hidden, non-routable reviews collection, upserts reviews by stable legacy path, publishes displayable reviews, keeps the legacy two-ID exclusions as drafts, verifies all 515 source IDs, and records results in reviews-import-report.json. It also creates the guest Optikal Bahari byline if the seed did not create it, then assigns it without overwriting existing byline credits. Both importers are idempotent and additive; neither drops or truncates staging data.

## Stage 6: authenticated parity audit

After Stage 4 authenticated smoke tests pass and Stage 5 staging import is complete:

    export PREVIEW_URL="$EMDASH_URL"
    export CF_ACCESS_CLIENT_ID="<staging-scoped-service-token-id>"
    export CF_ACCESS_CLIENT_SECRET="<staging-scoped-service-token-secret>"
    npm run migration:audit

The offline parity preflight writes migration/stage6-offline-output/ without requiring preview access. The authenticated crawler writes url-audit.csv, redirect-audit.csv, broken-links-images.csv, parity-report.json, and parity-report.md to migration/stage6-output/ after the preview is accessible.

The crawler checks every URL-map row, metadata/canonicals, redirect destinations, sitemap path coverage, key SEO/static endpoints, same-origin links, and rendered image URLs. GSC-specific top-page checks remain pending until the manual Search Console export replaces the placeholder migration/gsc-top-urls.csv.

## Safety boundaries

- Only the isolated Cloudflare Workers Preview target is allowed for content writes.
- No production Worker, D1, R2, KV, DNS, custom domain, or production content is touched.
- No account-wide Cloudflare Access policy is changed.
- If a conversion is ambiguous or loses an interactive component, block that item and implement a dedicated Astro component before proceeding.


## CI deployment corrections (2026-12-26)

- Preview Worker builds must use the Stage 4 preview configuration that omits the `EMDASH_ROOMS` Durable Object binding and `EmDashRoom` export. The local development/admin server remains independent and may still use its normal local runtime behavior.
- The Cloudflare preview build for this branch now completes successfully with that configuration. The Stage 5 source preflight and Stage 4 validation workflow also pass.
- The Cloudflare production Worker Build integration's PR-preview authentication reference was refreshed to an active Workers Builds token. The production trigger remains restricted to `main`; its deploy command and production Worker resources are unchanged.
