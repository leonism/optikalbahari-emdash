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
- Local Cloudflare CLI authentication has not been verified. Use `cf auth login` for an interactive local deploy. For GitHub Actions deployment, create a narrowly scoped Cloudflare API token and store it only as a repository secret; never commit the value.
  - Suggested token name: `optikalbahari-emdash-ci`
  - Minimum scope (adjust to actual deploy flow): Account Workers Scripts Edit, Account D1 Edit, Account R2 Edit, Account Workers R2 Storage Edit, Zone DNS Edit/Read (only `optikalbahari.com`), Zone Workers Routes Edit (if routes used), Account Workers Tail/Observability Read optional.
  - Record: token id/name/scope/location only (no value) here.
- Preview KV namespace created: `optikalbahari-emdash-preview-session` (`0fdc8dd438f04dd29acd8b36518c14e6`).
- Preview D1 created: `optikalbahari-emdashcms-preview`, id `954f1451-3eb5-46a2-a756-c1ee6b102998`, primary location APAC, read replication disabled.
- Preview R2 created: `optikalbahari-emdashcms-media-preview`, location APAC, storage class Standard.
- Preview Worker `optikalbahari-emdash-preview` is configured but not yet deployed. Do not bind preview code to production resources.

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
