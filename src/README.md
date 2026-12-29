# src map

Route entrypoints in `pages/`. Render in `components/`. Data/formatting rules in `utils/`. Request policy in `middleware.ts`.

## Folders

- `pages/` — Astro routes only: parse params, load data, render. No reusable markup.
  - `[slug].astro` resolves CMS page/post by slug (Jekyll-style root URLs).
  - `posts/[slug].astro` legacy compat redirect to `/<slug>/`.
  - `*.md.ts` / `rss.xml.ts` / `sitemap*.ts` / `robots.txt.ts` machine endpoints.
- `components/` — presentational/page-body components by domain.
  - `post/` post cards/pagination (`PostCard.astro`).
  - `home/` homepage sections.
  - `testimoni/` testimonial page sections.
  - `page/` page bodies/shared page blocks.
  - `promo/` promo rows (`PromoRow*.astro`) + `promo/cards/` single promo cards.
  - `seo/` JSON-LD / OG helpers.
  - `shared/` small shared render helpers.
- `layouts/Base.astro` — global shell (head, nav, masthead, footer, search modal).
- `utils/` — pure helpers and content loaders (no Astro route ownership).
  - `seo/` site constants, schema data, page-seo assembly.
  - `content/` posts/taxonomy/portable-text/markdown helpers.
  - `http/` xml helpers.
  - `locale.ts`, `reading-time.ts`, `site-identity.ts`.
- `styles/` — tokens/theme/typeset/tailwind.
- `types/` — ambient/types.
- `data/` — local generated/static data.

## Conventions

- Import with `@/` alias.
- Keep route behavior/URLs/markup/classes stable unless task says otherwise.
- Add new logic in `utils/`; keep pages thin.
- Before deleting/moving: `grep` for imports/usages.
- Proof: `npx astro check`, `npm run build:cf`, `npm run migration:verify`, `node scripts/verify-stage4-parity.mjs`.
