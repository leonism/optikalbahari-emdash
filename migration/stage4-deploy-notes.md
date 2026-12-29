# Stage 4 deployment and static-parity notes

## Current architecture

- Repository: `leonism/optikalbahari-emdash`; implementation PRs target `dev`. `main` and production remain protected.
- Worker identity: `optikalbahari-emdash`.
- Application data bindings: D1 `DB` and R2 `MEDIA`.
- Astro sessions are enabled for EmDash admin authentication. The Cloudflare adapter injects the `SESSION` KV binding. Do not add a Durable Object, Worker Loader, optional cache, or another KV namespace.
- Local development remains Node + SQLite + local uploads. Set `DEPLOY_TARGET=cloudflare` for Cloudflare builds to select the Cloudflare adapter and D1/R2 bindings.
- The branch Preview shares the existing D1 and R2 with the deployed base Worker. It is not an isolated database. Do not run schema/content/review writes through Preview.
- The existing Jekyll Cloudflare Pages project and `www.optikalbahari.com` remain production. No production Worker deployment, DNS, custom-domain, Pages, or content changes have been made.

## Current Preview evidence

- Branch: `dev` (manual runtime migration policy added to `astro.config.mjs`).
- Preview name: `codex-stage4-manual-migrations`.
- Preview URL: `https://codex-stage4-manual-migrations-optikalbahari-emdash.gerryleonugroho.workers.dev`.
- Deployment URL: `https://0a2585ca-optikalbahari-emdash.gerryleonugroho.workers.dev`.
- Preview ID: `e0f2657422c24b0bbfb88ca0c9891f8f`.
- Deployment ID: `0a2585ca-30f9-4bd2-bed9-c6e171d3f3a1`.
- Build outcome: local forced Preview build (`CLOUDFLARE_PREVIEW_BUILD=true DEPLOY_TARGET=cloudflare npm run build:cf:preview`) passed, then `DEPLOY_TARGET=cloudflare npx cf previews deploy --prebuilt --preview-name codex-stage4-manual-migrations` succeeded.
- Built virtual EmDash config contains `"migrations": { "runtime": "manual" }`.
- Preview bindings confirmed through the Cloudflare API: D1 `DB` (`f113a341-19e1-4548-9661-8f06141d6199`), R2 `MEDIA` (`optikalbahari-emdashcms-media`), KV `SESSION` (`99cfd0f15dbc4dcfb078178633219e2f`), `ASSETS`, and `EMDASH_SITE_URL`.
- Smoke test passed: `PREVIEW_URL=https://0a2585ca-optikalbahari-emdash.gerryleonugroho.workers.dev node scripts/verify-stage4-preview.mjs` reported all checks passing (homepage/security headers/cache/Vary/noindex, robots/LLM files, sitemaps, `.well-known` resources, EmDash admin route, Markdown negotiation, exact/wildcard SSR redirects, HTML/CSS/JS compression and immutable caching).
- Admin route returns EmDash Admin HTML. Admin sign-in remains unconfirmed.
- The Preview currently returns application responses without Cloudflare Access headers. The smoke scripts still accept optional preview-scoped Access service-token credentials.

## Runtime migration policy and shared-D1 finding

- Root cause of slow Preview TTFB: EmDash defaulted to runtime migration mode `auto`. Remote `_emdash_migrations` had zero rows, so cold initialization introspected all tables (~176 D1 queries) and attempted pending migrations starting at `002_media_status`. That migration adds `media.status`, which already exists on the shared D1, causing `MigrationFailedError` and a 30s per-isolate backoff. Fresh isolates repeated the work, producing ~16-20s TTFB.
- Early smoke requests caused EmDash runtime `auto` mode to record `001_initial` in `_emdash_migrations` (`applied_at` `2026-12-27T10:24:37.892Z`) and create `_emdash_migrations_lock`. No content rows changed: `ec_posts` 9, `ec_pages` 2, `media` 7.
- Cloudflare builds now use `migrations: { runtime: "manual" }` in `astro.config.mjs`. Runtime requests no longer check or apply migrations and no longer write to shared D1.
- Shared D1 schema remains inconsistent: 88 tables and only `001_initial` recorded; remote has `media.status` already but lacks local FTS tables and 79 indexes. Do not hand-edit `_emdash_migrations`. Remediation requires explicit shared-D1 write authorization and EmDash's supported `emdash migrate` workflow with a reviewed manifest.
- After deploying manual mode, Preview TTFB dropped to ~1.3-2.1s and all Stage 4 smoke checks passed.

## Cloudflare Preview build command

The current branch Preview trigger uses:

```sh
DEPLOY_TARGET=cloudflare npx cf previews deploy
```

This is important because the repository's default `astro.config.mjs` intentionally selects Node + SQLite for local development. Without `DEPLOY_TARGET=cloudflare`, the Preview build selects the Node adapter and Cloudflare reports that no `.cloudflare/output` was produced.

The Preview trigger uses the existing `optikalbahari-emdash-build-token`. No new Cloudflare API token or Workers Builds token was created.

## Access authentication

The repeatable smoke-test scripts read these process environment variables:

- `PREVIEW_URL`
- `CF_ACCESS_CLIENT_ID`
- `CF_ACCESS_CLIENT_SECRET`

They are read in `scripts/verify-stage4-preview.mjs` (lines 4-6) and `scripts/audit-stage6-preview.mjs` (lines 6-9). They are not hardcoded. Supply them to the environment that runs the scripts, such as a local shell or GitHub Actions secrets if the checks are added to a workflow. The service token must be scoped to this Preview hostname. Do not weaken the account-wide `All Workers` Access policy, and do not place credentials in source files or commit them.

## Static parity

- `public/_redirects` retains all legacy rules and appends one separately tracked GSC-observed supplemental 301 from `/8-merk-frame-kacamata-terkenal-dunia/` to `/8-merk-kacamata-terkenal-dunia/`.
- Static parity verifies 60 redirect rules: 59 legacy rules plus one supplemental rule.
- Static parity verifies 17 static parity files, including `_headers`, `robots.txt`, LLM files, Google verification files, `.well-known` resources, and the favicon.
- The source redirect snapshot remains in `migration/redirects-source.txt`; the supplemental alias is recorded in `migration/redirects-supplemental.txt`.

## SSR request/response parity still requiring live verification

- `src/middleware.ts` applies legacy 301 redirects to SSR routes, including the wildcard legacy `/posts/posts/*` rule.
- SSR HTML receives the agreed security headers and preview `X-Robots-Tag: noindex`.
- Markdown content negotiation preserves `Vary: Accept`; direct `/slug/index.md` responses should return `text/markdown` and `X-Markdown-Tokens: true`.
- Fingerprinted Astro assets use immutable caching. Edge Brotli/gzip behavior and HTML cache headers still require authenticated Preview HTTP checks.
- Do not mark live parity complete based only on a successful build.

## Service worker decision

The legacy Workbox service worker is not shipped. Its precache could retain obsolete Jekyll routes and assets. Revisit only with a separate EmDash service-worker strategy.

## Remaining Stage 4 gate

- [x] TypeScript/Astro validation and Cloudflare Worker build pass.
- [x] Cloudflare Preview build passes.
- [x] Redirect/static parity passes: 60 rules and 17 files.
- [x] HTTP smoke tests pass for redirects, headers, static MIME types, Markdown negotiation, sitemap/robots/LLM files, and compression.
- [ ] Admin sign-in is confirmed through the Preview.

## Production boundary

The existing base Worker has not been redeployed. Its current deployed bindings may differ from source. The branch Preview shares the existing D1/R2 resources, so all database writes remain blocked under the current production-protection authorization. No production cutover or DNS/custom-domain changes are authorized.
