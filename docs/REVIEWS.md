# Reviews (Testimoni) Sync

Google reviews for `/testimoni/` come from `public/api/reviews.json` (static snapshot). The frontend (`public/assets/js/reviews-ee5f901e98.js`) fetches that JSON and renders client-side.

This repo uses **no custom DB** for review delivery. Curation uses the existing **EmDash hidden `reviews` collection** (admin UI) when you want to pick which reviews to publish.

## Source

- Google place: Optikal Bahari
- Place URL: `https://www.google.com/maps/place/Optikal+Bahari+(Sejak+1978)+Optik+Terdekat+Rekomendasi+Untuk+Anda/@-6.1619969,106.8553111,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69f5a43786850d:0x9802c727c074ae8c!8m2!3d-6.1619969!4d106.857886!16s%2Fg%2F1tfljvsj`
- Apify actor: `compass/Google-Maps-Reviews-Scraper` (`Xb8osYTtOjlsgI6k9`)

## Files

- `public/api/reviews.json` — published reviews consumed by the website.
- `migration/stage5-output/reviews-import.json` — sync/import artifact (includes `excludedFromDisplay`).
- `migration/reviews-collection-schema.json` — EmDash `reviews` collection schema.
- `scripts/sync-google-reviews.mjs` — Apify fetch + normalize + Cloudinary image mirror + JSON write.
- `scripts/import-reviews-to-emdash.mjs` — upsert reviews into EmDash `reviews` collection.
- `scripts/export-reviews-from-emdash.mjs` — export published EmDash reviews to `public/api/reviews.json`.
- `.github/workflows/reviews-sync.yml` — biweekly + manual sync (direct commit when changed).

## Secrets / env

Required for Apify sync:

```bash
APIFY_TOKEN=
```

Required for Cloudinary image mirroring (optional but recommended; without these, original Google image URLs are kept):

```bash
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Optional:

```bash
GOOGLE_MAPS_PLACE_URL=...   # defaults to Optikal Bahari place URL
CLOUDINARY_REVIEWS_FOLDER=google-reviews
REVIEWS_LANGUAGE=en
REVIEWS_SYNC_MODE=delta|full
```

Required for EmDash import/export curation flow:

```bash
EMDASH_URL=https://<optikalbahari-emdash-preview-or-target>
EMDASH_TOKEN=
# Optional Cloudflare Access headers
CF_ACCESS_CLIENT_ID=
CF_ACCESS_CLIENT_SECRET=
```

Never commit secret values.

## Commands

```bash
# Delta sync (newest 50) from Apify -> updates JSON artifacts
npm run reviews:sync

# Full sync (all reviews) from Apify
npm run reviews:sync:full

# Export published reviews from EmDash admin -> public/api/reviews.json
npm run reviews:export -- --url "$EMDASH_URL"
```

Manual EmDash import (uses `migration/stage5-output/reviews-import.json`):

```bash
node scripts/import-reviews-to-emdash.mjs --apply --confirm-staging --url "$EMDASH_URL"
```

## Recommended flow (B: curation UI)

1. Run sync (`reviews:sync` or GitHub Action). This fetches new reviews and updates JSON/import artifacts. Existing `excludedFromDisplay` decisions are preserved by `reviewId`.
2. Import/sync into EmDash:
   - `node scripts/import-reviews-to-emdash.mjs --apply --confirm-staging --url "$EMDASH_URL"`
3. Curate in EmDash admin: publish reviews to show, unpublish/exclude to hide.
4. Export published reviews:
   - `npm run reviews:export -- --url "$EMDASH_URL"`
5. Commit/deploy the updated `public/api/reviews.json`.

## GitHub Action

Workflow: `.github/workflows/reviews-sync.yml`

- Cron: 1st and 15th of month, 06:00 UTC (biweekly-ish) + manual `workflow_dispatch`.
- Modes: `delta` (default) or `full`.
- Behavior: runs sync script and **direct-commits** changed `public/api/reviews.json` and `migration/stage5-output/reviews-import.json`.

The Action handles Apify fetch + JSON/Cloudinary sync. It does not curate in EmDash.

## Image handling

Google review photo/avatar URLs (`googleusercontent.com`) can expire or return 403.

- Sync mirrors images to Cloudinary folder `google-reviews/` with stable names like:
  - `google-reviews-<reviewId>-avatar`
  - `google-reviews-<reviewId>-photo-1`
- If mirror/download fails, the image URL is dropped (review text remains).
- Frontend also hides broken review images via `onerror` fallback.

## Notes

- Delta merge keeps older reviews already in artifacts; newest Apify data overlays matching `reviewId`s.
- `excludedFromDisplay` is preserved during sync.
- For full refresh after long gaps, run `npm run reviews:sync:full`.
- Apify runs cost money; use delta for routine sync and full only when needed.
