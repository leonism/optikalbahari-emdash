# Stage 4 deploy/static notes

## Deployment path (decision for now)
- Keep dev runtime: `astro.config.mjs` = node standalone + sqlite/local storage (works locally).
- Keep Cloudflare worker config: `cloudflare.config.ts` + `src/worker.ts` + D1/R2/DO bindings (names aligned to `optikalbahari-emdashcms`).
- Before prod deploy: align Astro runtime to Cloudflare-compatible EmDash deploy path (adapter/runtime) and test on staging. Do NOT deploy node/sqlite config to Workers.

## Static parity
- `public/_redirects`: verbatim from source.
- `public/_headers`: copied from source.
- `public/robots.txt`, `llms.txt`, `llms-full.txt`, google verification files, `.well-known/*`, `favicon.ico`, `CNAME`: present.

## SW decision
- Source had `sw.js` + workbox precache in postbuild. New build has no workbox precache manifest.
- Decision: **do not ship source sw.js** (would risk stale/broken cache). Revisit with explicit SW strategy post-cutover if needed.

## Compression/cache
- `compressHTML: true`, Vite minified assets verified in build.
- Cloudflare edge serves brotli/gzip for text assets; immutable hashed assets via Astro/Vite.
- Verify on preview with `curl -I` for `content-encoding`.
