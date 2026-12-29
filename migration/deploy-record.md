> **Architecture update (2026-12-27):** The older isolated-preview resource notes below are historical and no longer describe the target architecture. Keep only Worker `optikalbahari-emdash` and D1 `optikalbahari-emdashcms`. Cloudflare Worker Previews create per-branch preview URLs for the existing Worker. Local development connects to the shared D1 through remote bindings. Do not provision or use `optikalbahari-emdash-preview` or `optikalbahari-emdashcms-preview`. Remove obsolete preview-only resources only after checking that no active build configuration or binding references them.

# Deploy record (Optikal Bahari EmDash migration)

## Cloudflare (confirmed/created)
- Account owner email: `gerryleonugroho@gmail.com`
- Account ID: `281c94c282b3dbbc3feaaf8705972800`
- Account name: `gerry leo nugroho`
- Zone: `optikalbahari.com` (zone id `282fc5cbf98272b2c4576148089d3d70`, active, Free plan)
- Primary domain: `www.optikalbahari.com` (existing)
- Apex: `optikalbahari.com` (redirect to www, existing zone)
- EmDash Worker name: `optikalbahari-emdash` (deployed on `workers.dev`; no production custom domain currently attached). `optikalbahari-emdashcms` is the D1 database name, not the Worker name.

## Resources created (2026-12-21, via Cloudflare MCP)
- D1 (binding `DB`): name `optikalbahari-emdashcms`, id `f113a341-19e1-4548-9661-8f06141d6199`, region APAC, replication disabled
- R2 (binding `MEDIA`): name `optikalbahari-emdashcms-media`, location APAC, storage Standard, jurisdiction default

## Not created (manual / needs secret handling)
- Preview deployment is connected through Cloudflare Workers Builds, so no GitHub Actions Cloudflare secret is required.
  - The existing build token points to a rolled/deleted API token and cannot deploy.
  - Create a new account-owned API token named `optikalbahari-emdash-preview-deploy` with **Individual Workers Editor** scoped only to Worker `optikalbahari-emdash-preview`; set a 90-day expiration.
  - Do not grant account-wide Workers, D1, R2, KV, DNS, routes, or production Worker permissions to this preview token.
  - After creation, record only token ID/name/scope/expiry here; never paste or commit its value.
  - Production deployment credentials remain separate and must not be created or used before Stage 7.
- Preview KV namespace created: `optikalbahari-emdash-preview-session` (`0fdc8dd438f04dd29acd8b36518c14e6`).
- Preview D1 created: `optikalbahari-emdashcms-preview`, id `954f1451-3eb5-46a2-a756-c1ee6b102998`, primary location APAC, read replication disabled.
- Preview R2 created: `optikalbahari-emdashcms-media-preview`, location APAC, storage class Standard.
- Preview Worker `optikalbahari-emdash-preview` was created on 2026-12-26 with a temporary 503 bootstrap script and its `workers.dev` subdomain explicitly disabled. It is not yet serving the EmDash application. Do not bind preview code to production resources.

## CI token (manual)
- CLOUDFLARE_API_TOKEN: <paste in secret manager only; do NOT commit>
- Token id/name: <fill after create>
- Scope: <fill>
- Stored at: <CI/secret manager location>

## Runtime/binding notes
- `cloudflare.config.ts` is mode-aware. Default/production uses Worker `optikalbahari-emdash`, D1 `optikalbahari-emdashcms`, R2 `optikalbahari-emdashcms-media`, and the existing production `SESSION` namespace. `--mode preview` uses Worker `optikalbahari-emdash-preview`, D1 `optikalbahari-emdashcms-preview`, R2 `optikalbahari-emdashcms-media-preview`, and preview KV namespace `0fdc8dd438f04dd29acd8b36518c14e6`.
- `astro.config.mjs` keeps Node + local SQLite/uploads for local development; `DEPLOY_TARGET=cloudflare` selects `@astrojs/cloudflare` and the EmDash D1/R2 adapters matching `DB` and `MEDIA`.
- Use `npm run build:cf:preview` then `cf deploy --prebuilt --mode preview` for isolated preview. Preview D1 and R2 have already been provisioned; the preview deployment will create/update only the isolated preview Worker and bind these resources. Use `npm run build:cf` then `cf deploy --prebuilt` only for the production Worker at Stage 7.
- Free plan trial: no `LOADER`, no custom `limits.cpuMs`. Large EmDash import/export may hit Free 10ms CPU; use staged/small imports or upgrade later.

## Preview build connection (2026-12-26)
- GitHub repository connection: `8f200c3d-b96b-4509-aec3-2531de40a187` for `leonism/optikalbahari-emdash`.
- Cloudflare Workers Builds trigger: `c59b326d-5e43-4891-b70f-b8cbfc111a83`, named `Optikal Bahari EmDash Preview (non-production branches)`.
- Trigger builds with `npm ci && npm run build:cf:preview` and deploys with `npx cf deploy --prebuilt --mode preview`. It excludes `main`; non-production branches build into the isolated preview Worker.
- The first manual build (`0e977484-5f71-433a-a675-8695cc29b8c9`) stopped before checkout because the existing build token (`380d0d67-c4ca-4d45-a131-5cf39d9629da`) references a Cloudflare API token that has been rolled or deleted. No application code was deployed.
- The existing build token's associated token ID is stale. Replace it with a new account-owned API token scoped to **Individual Workers Editor** for the preview Worker only, then create a new Workers Builds token and update the trigger. Do not use an account-wide Workers Editor token or any production Worker permission.
- Preview Worker tag: `b3d99919eeb04d36bee2ac0167443bb4`. Its temporary bootstrap script remains inaccessible on workers.dev until a successful preview build and subsequent security checks.
