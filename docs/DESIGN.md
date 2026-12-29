# Design System (Optikal Bahari)

Source of truth: `src/styles/style.css` (single merged stylesheet).

## Token model

- Canonical tokens use `--ds-*`.
- Legacy aliases are kept for compatibility (`--color-*`, `--font-*`, `--space-*`, `--radius-*`, etc.) and map to `--ds-*`.
- New/changed styling should use `--ds-*` tokens.
- Theme override point: edit the `Theme overrides` section in `src/styles/style.css` (`:root` block, unlayered).

## Color tokens

| Token | Purpose |
|---|---|
| `--ds-color-bg` | Page canvas/background |
| `--ds-color-surface` | Card/input/menu surface |
| `--ds-color-fill` | Muted fill (chips/code/hover) |
| `--ds-color-fill-strong` | Stronger muted fill |
| `--ds-color-bg-subtle` | Subtle alternate background |
| `--ds-color-text` | Primary text |
| `--ds-color-text-secondary` | Secondary text |
| `--ds-color-muted` | Meta/label text |
| `--ds-color-border` | Default border/divider |
| `--ds-color-border-subtle` | Subtle border/divider |
| `--ds-color-border-strong` | Strong border/input hover |
| `--ds-color-ring` | Focus/ring/shadow ring |
| `--ds-color-media-outline` | Image/media outline |
| `--ds-color-shadow` | Base shadow color |
| `--ds-color-shadow-strong` | Strong shadow color |
| `--ds-color-brand` | Brand/action solid color |
| `--ds-color-brand-hover` | Brand/action hover |
| `--ds-color-on-brand` | Text/icon on brand solid |
| `--ds-color-brand-ring` | Brand focus ring mix |

Color values use `light-dark(light, dark)` where supported, with a `@supports not (color: light-dark(#000,#fff))` fallback block.

## Typography tokens

| Token | Purpose |
|---|---|
| `--ds-font-body` | Body font family (`--font-body` from Astro fonts) |
| `--ds-font-heading` | Heading font family |
| `--ds-font-mono` | Monospace/code font |
| `--ds-font-weight-normal/medium/semibold/bold` | Core weights |
| `--ds-font-weight-heading` | Heading weight |
| `--ds-font-weight-display` | Display/title weight |
| `--ds-text-xs/sm/base/md/lg/xl/2xl/3xl/display` | Type scale |
| `--ds-leading-tight/snug/normal/relaxed` | Line heights |

## Spacing tokens

`--ds-space-xs` (0.25rem), `--ds-space-sm` (0.5rem), `--ds-space-md` (1rem), `--ds-space-lg` (1.5rem), `--ds-space-xl` (2rem), `--ds-space-2xl` (3rem), `--ds-space-3xl` (5rem), `--ds-space-4xl` (7rem).

## Layout tokens

| Token | Purpose |
|---|---|
| `--ds-layout-content-width` | Article/content column width (680px) |
| `--ds-layout-prose-width` | Prose measure (60ch) |
| `--ds-layout-max-width` | Alias of content width |
| `--ds-layout-wide-width` | Wide frame width (1200px) |
| `--ds-layout-meta-col-width` | Article meta rail width |
| `--ds-layout-gutter-width` | Article side rail width |
| `--ds-layout-frame-margin` | Outer frame margin |
| `--ds-layout-frame-padding` | Inner frame padding |

## Radius / shape tokens

`--ds-radius-sm` (6px), `--ds-radius-md` (8px), `--ds-radius-lg` (12px), `--ds-radius-xl` (18px), `--ds-radius-pill` (999px), `--ds-card-padding` (6px).

## Motion tokens

`--ds-ease-out`, `--ds-transition-fast` (150ms), `--ds-transition-base` (250ms).

## Avatar / misc

`--ds-avatar-xs/sm/md/lg`, `--ds-tag-padding-y`.

## Shadow tokens

`--ds-shadow-sm`, `--ds-shadow-card`, `--ds-shadow-card-hover`, `--ds-shadow-lg`.

## Legacy alias map (compat)

Common aliases preserved:
- Colors: `--color-bg/surface/fill/fill-strong/text/text-secondary/muted/border/border-subtle/border-strong/ring/media-outline/shadow/shadow-strong/brand/brand-hover/on-brand/brand-ring`
- Fonts: `--font-heading`, `--font-mono`, `--font-weight-*`, `--font-size-*`, `--leading-*`
- Spacing/layout: `--space-*`, `--content-width`, `--prose-width`, `--max-width`, `--wide-width`, `--meta-col-width`, `--gutter-width`, `--frame-margin`, `--frame-padding`
- Shape/motion/misc: `--radius-*`, `--radius`, `--card-padding`, `--transition-*`, `--ease-out`, `--avatar-size-*`, `--tag-padding-y`, `--shadow-*`
- EmDash search: `--emdash-search-*`

## File structure (`src/styles/style.css`)

1. External imports (`tailwindcss`, fonts)
2. Canonical `--ds-*` tokens + legacy aliases (`@layer base`)
3. Light-dark fallback (`@supports not`)
4. Theme overrides (`:root`, unlayered)
5. Component/utility styles (former `tailwind.css` custom rules)
6. Typeset layer
7. Prose / Portable Text layer
8. Legacy critical/main CSS (previously linked from `public/assets/dist/`)

## Notes

- Keep `@import` statements at top of `style.css`.
- Prefer token usage over hardcoded colors/sizes in new CSS.
- `Base.astro` imports `../styles/style.css`; legacy `/assets/dist/styles.min*.css` and `/assets/dist/critical.min.css` links removed.
