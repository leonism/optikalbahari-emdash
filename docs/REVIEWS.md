# Reviews (Testimoni) Sync

Google reviews power `/testimoni/`. Public site reads **published EmDash reviews** from the dynamic SSR endpoint `GET /api/reviews.json` (no static `public/api/reviews.json`).

Admin curation happens in EmDash:
- built-in collection: `/_emdash/admin/content/reviews` (raw CRUD)
- dedicated ops page: `/_emdash/admin/plugins/reviews-admin/reviews` (stars, rating sort/filter, photo previews, publish/unpublish, sync controls, Apify allowance/cost, reconciliation)

## Source

- Google place: Optikal Bahari
- Place URL: `https://www.google.com/maps/place/Optikal+Bahari+(Sejak+1978)+Optik+Terdekat+Rekomendasi+Untuk+Anda/@-6.1619969,106.8553111,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69f5a43786850d:0x9802c727c074ae8c!8m2!3d-6.1619969!4d106.857886!16s%2Fg%2F1tfljvsj`
- Apify actor: `compass/Google-Maps-Reviews-Scraper` (`Xb8osYTtOjlsgI6k9`)

## Data flow

1. `scripts/sync-google-reviews.mjs` fetches from Apify (`delta` max 50 newest, `full` max 9999), normalizes records, mirrors avatar/review photos to Cloudinary (`google-reviews/`), writes `migration/stage5-output/reviews-import.json`.
2. `scripts/import-reviews-to-emdash.mjs` upserts into EmDash `reviews` by `legacy_path`/source ID.
   - new reviews: auto-published
   - existing published/published-with-changes: source fields updated, stays published
   - existing draft/unpublished: source fields updated, stays unpublished (admin curation wins)
   - full mode can pass `--reconcile-missing` to unpublish EmDash reviews whose source ID is missing from import
3. Site serves published reviews from D1 via `src/pages/api/reviews.json.ts`.

## Files

- `src/pages/api/reviews.json.ts` — dynamic SSR endpoint for frontend.
- `plugins/reviews-admin/*` — dedicated admin plugin page + routes.
- `scripts/sync-google-reviews.mjs` — Apify fetch + Cloudinary mirror + import artifact.
- `scripts/import-reviews-to-emdash.mjs` — idempotent EmDash import/upsert.
- `scripts/export-reviews-from-emdash.mjs` — optional backup export to JSON (default `migration/stage5-output/reviews-public.json`).
- `.github/workflows/reviews-sync.yml` — biweekly cron + manual sync/import.
- `migration/reviews-collection-schema.json` — reviews schema.

## Secrets / env

Apify sync:

```bash
APIFY_TOKEN=
```

Cloudinary mirror (recommended; without these original Google URLs may remain):

```bash
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

EmDash live import (GitHub Actions / local):

```bash
EMDASH_URL=https://v2.optikalbahari.com
EMDASH_TOKEN=
# Optional Cloudflare Access headers
CF_ACCESS_CLIENT_ID=
CF_ACCESS_CLIENT_SECRET=
```

Admin plugin runtime (Worker/server env, never print):

```bash
APIFY_TOKEN=             # allowance/cost panel
GITHUB_ACTIONS_TOKEN=    # workflow dispatch + run status (fine-grained PAT, repo Actions read/write)
```

Never commit secret values.

## Commands

```bash
# Delta sync (newest 50) from Apify -> updates import artifact
npm run reviews:sync

# Full sync (all reviews) from Apify
npm run reviews:sync:full

# Import artifact into live EmDash (idempotent)
node scripts/import-reviews-to-emdash.mjs --apply --confirm-staging --url "$EMDASH_URL"

# Full reconcile import (unpublish EmDash rows missing from full import)
node scripts/import-reviews-to-emdash.mjs --apply --confirm-staging --url "$EMDASH_URL" --reconcile-missing

# Optional backup export of published EmDash reviews to JSON
npm run reviews:export -- --url "$EMDASH_URL"
```

## Admin ops

`/_emdash/admin/plugins/reviews-admin/reviews` shows:
- rating stars + sort/filter + date/status
- reviewer photo/review photo previews
- explicit Publish/Unpublish (admin curation)
- links to edit review and original Google review
- manual Delta/Full sync buttons (dispatches GitHub Actions workflow; full asks confirmation)
- GitHub last run status/link
- Apify monthly usage/limit/remaining + average run cost estimate (run-level average; actual cost in Apify run)
- reconciliation counters (Google reported 521 vs EmDash totals/unique source IDs) and likely gap causes

## GitHub Action

Workflow: `.github/workflows/reviews-sync.yml`

- Cron: `0 6 1,15 * *` (1st and 15th, 06:00 UTC) + manual `workflow_dispatch`.
- Modes: `delta` (default) or `full`.
- Steps: Apify sync -> live EmDash import when `EMDASH_URL`/`EMDASH_TOKEN` secrets exist -> commit changed import artifact.
- Full mode passes `--reconcile-missing`.

## Notes

- Sync preserves `excludedFromDisplay` by review ID in artifact; admin publish state in EmDash is the site source of truth.
- Cloudinary mirrored URLs are stable (`google-reviews/google-reviews-<id>-avatar|photo-n`).
- Google UI total (521) can differ from fetched/imported unique IDs; run full sync and inspect admin reconciliation/import report.
- Apify cost is paid usage; use delta for routine sync, full only when needed.

## Troubleshooting

### Cloudflare 1102 (Worker exceeded resource limits) on publish

- Symptom: import fails with `HTTP 503 ... error_code 1102 worker_exceeded_resources` during `POST /_emdash/api/content/reviews/<id>/publish`.
- Meaning: the EmDash publish request exceeded Cloudflare Worker CPU/memory. Cloudflare marks this non-retryable for the same request.
- Importer behavior: does **not** retry 1102. It fails with review IDs (`sourceId`, `slug`, `emdashId`) and operation context.
- Safe next step: rerun import/sync after reducing publish workload. Import is idempotent (matches by `legacy_path`/`source_review_id`/slug), skips unchanged already-published reviews, and resumes from remaining work. A partial run may have published some earlier reviews.
- If it recurs on the same review: inspect that review's payload size/related data and EmDash publish path (server-side). The publish endpoint is implemented in EmDash (dependency), not this repo; fix requires server-side EmDash/worker optimization or smaller publish work units.
