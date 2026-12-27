> **Session correction (2026-12-27):** Astro sessions have been re-enabled by removing `session: false` from `astro.config.mjs`. This supersedes the earlier Preview evidence below that described sessions as intentionally disabled. The next Preview build must confirm the `SESSION` binding is available; EmDash admin sign-in and PAT creation can then be tested. The existing session KV namespace is to be reused. No new KV namespace or Durable Object is authorized.

> **Architecture update (2026-12-27):** This note supersedes the earlier isolated-preview setup below. Use one Worker identity, `optikalbahari-emdash`, and one D1 database, `optikalbahari-emdashcms`. Cloudflare Worker Previews create branch-specific preview URLs from that Worker. Local development uses Cloudflare remote bindings to connect to the same D1. PR CI performs build and dry-run validation only. It must not apply schema migrations or import content automatically because the shared D1 is also used by the deployed Worker. Back up and verify the D1 before any separately approved migration/import. Do not modify the production Worker deployment, `main` branch, or custom domains as part of this PR.

# Stage 4 deployment and static-parity notes

## Latest successful PR Preview deployment (2026-12-27)

- Branch: codex/stage4-disable-astro-sessions.
- Commit: 0d96447a1aa81126153e55af51e78c4b6b465197.
- Preview URL: https://codex-stage4-disable-astro-sessions-optikalbahari-emdash.gerryleonugroho.workers.dev.
- Preview ID: 103a368b28394dc4bc2b9fd6cc4615b9.
- Cloudflare build UUID: 65783295-9df7-4911-888f-8591d3a7c5fc.
- Deployment ID: 2904d14e-ea0c-422e-8f8a-146764edb9bb.
- Build outcome: success. The build log contains no automatic SESSION KV provisioning; it does emit the expected warning that EmDash admin sign-in is unavailable while Astro sessions are disabled.
- GitHub Stage 4 validation run 52075789778 passed. Static parity verified 60 redirect rules (59 legacy plus one GSC-observed supplemental alias) and 17 static parity files.
- Authenticated HTTP checks were not run because Cloudflare Access credentials are not configured for the Preview. This is a build/static validation result, not live HTTP parity.


## Latest PR Preview build evidence (2026-12-27)

- Cloudflare Workers Builds successfully deployed the codex/stage4-disable-astro-sessions branch from commit 8a24dcb0a63591b3f6a7a4b5c313fe94648aa7c9.
- Preview URL: https://codex-stage4-disable-astro-sessions-optikalbahari-emdash.gerryleonugroho.workers.dev.
- Preview ID: 103a368b28394dc4bc2b9fd6cc4615b9; deployment ID: 9d6fdf98-f25e-4819-bb08-b8f3b118dbb0; build UUID: e33ec562-8150-4f50-9590-bf8b8507d859.
- Build outcome: success. The build log no longer reports automatic Cloudflare KV session binding injection. It does warn that EmDash admin sign-in requires an Astro session; this is the expected trade-off while session storage is deliberately disabled.
- This confirms the Preview build configuration change, not live HTTP parity. Cloudflare Access still gates the Preview, and no preview-scoped Access service-token credentials are configured. HTTP smoke tests remain pending.


## Current dev Preview evidence (2026-12-27)

- Cloudflare Workers Builds created the `dev` branch Preview from commit `438f8a2b931ca8ebeb2fb10111961ca08e99e32d`.
- Preview URL: `https://dev-optikalbahari-emdash.gerryleonugroho.workers.dev`.
- Preview deployment ID: `eca9ecfe-31ae-4415-9081-390a8b65e57a`; Preview ID: `50006fc239d94598b375f06e172af6ab`; build UUID: `28f150e8-ebd5-4a4e-91a6-33c7fcad7272`.
- Cloudflare build outcome: success. This proves deployment/build only, not HTTP parity.
- The build log explicitly reported Astro enabling KV-backed sessions with binding `SESSION`, despite `cloudflare.config.ts` containing only `DB` and `MEDIA`. This is why the current fix adds `session: false` to `astro.config.mjs` and an automated assertion to the Stage 4 parity check. A fresh Preview build must confirm the log no longer provisions `SESSION`.
- The deployed base Worker still has its older `SESSION` KV and `EMDASH_ROOMS` Durable Object bindings. It has not been redeployed or modified. Keep production protected.
- The Cloudflare Access application `All Workers` previously returned its sign-in page for preview requests. Authenticated HTTP smoke tests still require preview-scoped Access service-token credentials; none are configured in the Preview build environment variables.


## Deployment target and production boundary

- EmDash runtime target: **Cloudflare Workers**, using Astro 7, `@astrojs/cloudflare` 15, and `@emdash-cms/cloudflare`.
- Keep local development independent: `astro.config.mjs` defaults to Node standalone + SQLite + local uploads.
- `DEPLOY_TARGET=cloudflare` selects the Cloudflare adapter and EmDash adapters: `database: d1({ binding: "DB" })` and `storage: r2({ binding: "MEDIA" })`.
- `cloudflare.config.ts` and `src/worker.ts` are the deployment source of truth. The config pins `accountId` to the owning Cloudflare account. Production keeps Worker `optikalbahari-emdash` and its existing production D1/R2/KV bindings, including the `EmDashRoom` Durable Object binding. `mode=preview` selects Worker `optikalbahari-emdash-preview` with isolated preview database, bucket, and session KV namespace. The preview omits `EMDASH_ROOMS` and its Durable Object export so Cloudflare Worker Previews use EmDash single-editor mode, which is the documented Preview behavior.
- Run `npm run build:cf` for production-mode CI validation and `npm run build:cf:preview` to validate the isolated preview adapter/build. Workers Builds runs typecheck and parity checks, then `cf previews deploy --mode preview` performs the actual Preview build and deployment with `DEPLOY_TARGET=cloudflare` set. Preview mode selects isolated Worker and D1/R2/KV bindings; do not deploy preview code using the default production mode.
- The existing Pages project `optikalbahari` remains connected to the legacy `leonism/OptikalBahari` Jekyll repository. It still owns `www.optikalbahari.com`, the apex, and the existing dev/staging domains. Do not change Pages settings, DNS, custom domains, or production traffic during Stage 4.
- The existing production EmDash Worker remains separate at its `workers.dev` entrypoint and continues to bind only to production resources. Preview mode uses `optikalbahari-emdash-preview.gerryleonugroho.workers.dev`, D1 `optikalbahari-emdashcms-preview`, R2 `optikalbahari-emdashcms-media-preview`, and an isolated session KV namespace.

## Preview deployment evidence

- Cloudflare Workers Build completed successfully for commit `1d032f3ced4a662b36865f6985ca0135288f774d` on branch `codex/stage4-explicit-cloudflare-account`.
- Build command: `npm run typecheck && node scripts/verify-stage4-parity.mjs`; Astro check reported 0 errors, 0 warnings, and 0 hints. The parity script verified 59 legacy redirect rules and 16 static parity files.
- Preview deploy command: `npx cf previews deploy --mode preview`. Cloudflare returned Preview ID `65e50c77fdf6413e960f95d2f741ea0a`, deployment ID `aeb318b8-1aa1-4053-9143-a1bfccf6adfb`, and URL:
  `https://codex-stage4-explicit-cloudflare-a-optikalbahari-emdash-preview.gerryleonugroho.workers.dev`
- `scripts/verify-stage4-preview.mjs` contains repeatable authenticated checks for homepage security/cache headers, static and `.well-known` files, EmDash admin, Markdown negotiation, exact/wildcard redirects, and Brotli/gzip plus immutable CSS/JS caching. It requires `PREVIEW_URL`, `CF_ACCESS_CLIENT_ID`, and `CF_ACCESS_CLIENT_SECRET` as Workers Builds environment variables; the latter two must be Cloudflare Access service-token credentials scoped to this exact preview hostname. They are never committed to Git.
- The preview Worker subdomain and Preview URLs are enabled. Requests to `/`, `/robots.txt`, `/llms.txt`, and `/_emdash/admin` currently reach the Cloudflare Access application named **All Workers** and return its sign-in page. This confirms the Access gate is active, but it prevents unauthenticated verification of application routes, headers, and content negotiation.
- The staging preview omits `EMDASH_ROOMS` and the `EmDashRoom` Durable Object export. EmDash documents Worker Previews as single-editor mode when this binding is absent; production retains the Durable Object binding.

## Static parity

- `public/_redirects` is byte-identical to the legacy `_redirects` (same Git blob SHA).
- `public/_headers` is byte-identical to the legacy `_headers` (same Git blob SHA).
- `public/CNAME` is byte-identical to the legacy `CNAME` (same Git blob SHA). It is retained as a source artifact; it does not attach a Worker custom domain.
- `public/robots.txt`, `llms.txt`, `llms-full.txt`, both Google verification files, `.well-known/*`, and `favicon.ico` are present.
- `public/_redirects` and `public/_headers` remain authoritative for static assets. Cloudflare documents that these files do not modify responses generated by Worker code, so SSR behavior is also implemented by `src/middleware.ts`.

## SSR request/response parity

- Astro middleware reads the source redirect snapshot in `migration/redirects-source.txt` and applies the legacy 301 rules to SSR routes, including the wildcard legacy `/posts/posts/*` rule. The public static `_redirects` file remains unchanged.
- The legacy HTML security policy is applied to SSR HTML responses: HSTS, frame/content-type/referrer/permissions policies, and the existing CSP. The EmDash admin path is excluded from CSP so the public-site policy is not imposed on the CMS admin UI.
- The middleware preserves `Vary: Accept` and supports Markdown content negotiation for existing top-level page/post routes. Direct `/slug/index.md` responses return `text/markdown` and `X-Markdown-Tokens: true`.
- The old Pages middleware's hand-written precompressed `.zst/.br/.gz` file lookup is intentionally not ported. Cloudflare edge compression is the target; delivery encoding still requires live preview verification.

## Service worker decision

- Source had `sw.js` + Workbox precache in postbuild. The new build has no matching Workbox precache manifest.
- Decision: **do not ship the source `sw.js`** because it could cache obsolete Jekyll routes/assets and produce stale or broken responses. Revisit only with an explicit EmDash service-worker strategy.

## Compression and cache

- `compressHTML: true` remains enabled.
- Vite production build minification remains enabled.
- Hashed Astro assets use immutable one-year caching from `public/_headers`.
- HTML/static cache policy and edge `br`/`gzip` encoding must be checked against the isolated preview Worker with `curl -sSI` and requests for HTML, CSS, JS, JSON, and `.well-known` files. Do not mark this item verified until response headers have been captured.

## Preview CI/CD connection status (2026-12-26)

- GitHub repository connection and Cloudflare Workers Builds trigger have been created for `leonism/optikalbahari-emdash`.
- The trigger excludes `main` and runs the isolated preview build/deploy commands for non-production branches only.
- A temporary bootstrap Worker exists as `optikalbahari-emdash-preview`; its workers.dev subdomain and preview URLs are disabled. It returns HTTP 503 and is not the EmDash application.
- First build attempt stopped before source checkout because the pre-existing build token references a rolled/deleted Cloudflare API token. No deployment occurred.
- Required credential recovery: create an account-owned API token named `optikalbahari-emdash-preview-deploy`, with **Individual Workers Editor** scoped only to `optikalbahari-emdash-preview`, expiring after 90 days. The token value must remain in Cloudflare's credential store and must never be committed or pasted into repository files. After its creation, retrieve its token ID through the account token list, create a replacement Workers Builds token, and update the trigger.
- Do not grant production Worker permissions, DNS permissions, or production D1/R2 access to the preview deployment token.


## Workers Builds authentication recovery (2026-12-26)

- The existing production Worker Build trigger's original build token stopped authenticating preview-creation checks after the underlying Cloudflare API token was rolled/deleted. Cloudflare logs failed before checkout with: "The build token selected for this build has been deleted or rolled".
- The production trigger's build-token reference was updated to the currently active Optikal Bahari preview Workers Builds token. This changes only the CI authentication reference. The production trigger remains restricted to the `main` branch, and its build/deploy commands, Worker script, production bindings, routes, custom domains, D1/R2 data, and DNS were not changed.
- The isolated preview trigger remains separate and excludes `main`. Preview code continues to omit the co-editing Durable Object binding; production retains it.
- New pull-request check runs are required to confirm that the rotated build-token reference resolves the Cloudflare preview-creation authentication error.
