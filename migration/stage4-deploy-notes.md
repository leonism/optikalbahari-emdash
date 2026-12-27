# Stage 4 deployment and static-parity notes

## Current architecture

- Repository: `leonism/optikalbahari-emdash`; implementation PRs target `dev`. `main` and production remain protected.
- Worker identity: `optikalbahari-emdash`.
- Application data bindings: D1 `DB` and R2 `MEDIA`.
- Astro sessions are enabled for EmDash admin authentication. The Cloudflare adapter injects the `SESSION` KV binding. Do not add a Durable Object, Worker Loader, optional cache, or another KV namespace.
- Local development remains Node + SQLite + local uploads. Set `DEPLOY_TARGET=cloudflare` for Cloudflare builds to select the Cloudflare adapter and D1/R2 bindings.
- The branch Preview shares the existing D1 and R2 with the deployed base Worker. It is not an isolated database. Do not run schema/content/review writes through Preview.
- The existing Jekyll Cloudflare Pages project and `www.optikalbahari.com` remain production. No production Worker deployment, DNS, custom-domain, Pages, or content changes have been made.

## Current PR Preview evidence

- Branch: `codex/stage4-6-finalized`.
- Source commit built: `e71361a11813b4040e47bf66fa8497a63b808ff7`. Subsequent branch changes at the time of this note are documentation-only.
- Preview URL: `https://codex-stage4-6-finalized-optikalbahari-emdash.gerryleonugroho.workers.dev`.
- Preview ID: `797765097be3426497413d37d64a8efe`.
- Cloudflare build UUID: `621c68da-4700-4855-895f-1d478b6f7dec`.
- Deployment ID: `a182e908-802a-4eb5-88a8-7c82114fe504`.
- Build outcome: success.
- The successful build ran `DEPLOY_TARGET=cloudflare npx cf previews deploy`. Logs confirm `@astrojs/cloudflare` was selected and Astro enabled sessions with the `SESSION` KV binding.
- The Preview is behind Cloudflare Access (`All Workers`). Authenticated HTTP smoke tests have not yet run because no Preview-scoped service-token credentials are configured.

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

- [x] TypeScript/Astro validation and Cloudflare Worker build pass in GitHub Actions.
- [x] Isolated Cloudflare Preview build passes.
- [x] Redirect/static parity passes: 60 rules and 17 files.
- [ ] Authenticated HTTP smoke tests pass for redirects, headers, static MIME types, Markdown negotiation, sitemap/robots/LLM files, and compression.
- [ ] Admin sign-in is confirmed through the authenticated Preview.

## Production boundary

The existing base Worker has not been redeployed. Its current deployed bindings may differ from source. The branch Preview shares the existing D1/R2 resources, so all database writes remain blocked under the current production-protection authorization. No production cutover or DNS/custom-domain changes are authorized.
