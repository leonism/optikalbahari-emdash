# Build behavior notes (source)

Source: Jekyll + package.json postbuild pipeline.

## package.json scripts (key)
- build:prod: JEKYLL_ENV=production bundle exec jekyll build --config _config.yml
- postbuild: node _scripts/post-built/post-build.js (consolidate, purge, critical, minify html/js, responsive images, image conversion, service worker precache, compression)
- fetchreviews: node _scripts/fetchReviews.mjs (Google Places -> _data/reviews.json, meta, timestamp)

## post-build.js
- Runs PurgeCSS, critical CSS, terser/minify, html minify, responsive images, image conversion, workbox precache for sw.js, gzip/brotli compression outputs.
- Migration must preserve outcomes: minified HTML/CSS/JS, compressed delivery, optimized assets, SW decision explicit.

## sw.js
- Present in source root. Decide: port, replace, or drop (document).

## Cloudflare
- wrangler.json exists (observability only). _headers and _redirects are primary CF Pages artifacts.
- _headers sets cache/CORS/security and .well-known content-types.
