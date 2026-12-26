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
- Staging Worker/D1/R2 have NOT been created. The currently deployed EmDash Worker binds the production-named D1 database and R2 bucket, so it is NOT an isolated preview target. Create separate staging resources before deploying preview code.

## CI token (manual)
- CLOUDFLARE_API_TOKEN: <paste in secret manager only; do NOT commit>
- Token id/name: <fill after create>
- Scope: <fill>
- Stored at: <CI/secret manager location>

## Runtime/binding notes
- `cloudflare.config.ts` is the Cloudflare deployment configuration: Worker `optikalbahari-emdash`, D1 binding `DB` -> `optikalbahari-emdashcms`, R2 binding `MEDIA` -> `optikalbahari-emdashcms-media`, plus existing DO/KV bindings.
- `astro.config.mjs` keeps Node + local SQLite/uploads for local development; `DEPLOY_TARGET=cloudflare` selects `@astrojs/cloudflare` and the EmDash D1/R2 adapters matching `DB` and `MEDIA`.
- Use `npm run build:cf` then `cf deploy --prebuilt` only after selecting an environment with isolated staging D1/R2 bindings. Do not deploy preview code to the currently production-bound Worker.
- Free plan trial: no `LOADER`, no custom `limits.cpuMs`. Large EmDash import/export may hit Free 10ms CPU; use staged/small imports or upgrade later.
