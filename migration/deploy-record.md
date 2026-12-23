# Deploy record (Optikal Bahari EmDash migration)

## Cloudflare (confirmed/created)
- Account owner email: `gerryleonugroho@gmail.com`
- Account ID: `281c94c282b3dbbc3feaaf8705972800`
- Account name: `gerry leo nugroho`
- Zone: `optikalbahari.com` (zone id `282fc5cbf98272b2c4576148089d3d70`, active, Free plan)
- Primary domain: `www.optikalbahari.com` (existing)
- Apex: `optikalbahari.com` (redirect to www, existing zone)
- Worker/project name (target): `optikalbahari-emdashcms`

## Resources created (2026-12-21, via Cloudflare MCP)
- D1 (binding `DB`): name `optikalbahari-emdashcms`, id `f113a341-19e1-4548-9661-8f06141d6199`, region APAC, replication disabled
- R2 (binding `MEDIA`): name `optikalbahari-emdashcms-media`, location APAC, storage Standard, jurisdiction default

## Not created (manual / needs secret handling)
- `CLOUDFLARE_API_TOKEN` not created by agent (token value would be secret). Create via Cloudflare dashboard or API and store in CI secret manager; do not commit.
  - Suggested token name: `optikalbahari-emdashcms-ci`
  - Minimum scope (adjust to actual deploy flow): Account Workers Scripts Edit, Account D1 Edit, Account R2 Edit, Account Workers R2 Storage Edit, Zone DNS Edit/Read (only `optikalbahari.com`), Zone Workers Routes Edit (if routes used), Account Workers Tail/Observability Read optional.
  - Record: token id/name/scope/location only (no value) here.
- Staging D1/R2/worker not created (trial uses prod resources only unless split requested).

## CI token (manual)
- CLOUDFLARE_API_TOKEN: <paste in secret manager only; do NOT commit>
- Token id/name: <fill after create>
- Scope: <fill>
- Stored at: <CI/secret manager location>

## Runtime/binding notes
- `cloudflare.config.ts` must match names/bindings above before deploy.
- `astro.config.mjs` currently node+local sqlite/uploads (dev). Switch to Cloudflare-compatible runtime/bindings for deploy.
- Free plan trial: no `LOADER`, no custom `limits.cpuMs`. Large EmDash import/export may hit Free 10ms CPU; use staged/small imports or upgrade later.
