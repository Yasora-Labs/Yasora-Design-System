# Consumption & Override Guide

## Pinning a version

`@yasora/design-system` is currently a **private** repository (`Yasora-Labs/Yasora-Design-System`). Pin products to a specific git tag or commit SHA rather than floating on `main`.

- Current baseline: `v0.4.0` (YasMemora app glass). Optional `@yasora/design-system/products.css` selects a per-product accent via `data-product`; the five-variable override allow-list is unchanged.
- Exports in `package.json`:
  - `@yasora/design-system/fonts/*` — self-hosted OFL font subsets (`fonts.css` + `.woff2`)
  - `@yasora/design-system/css/tokens.css` — generated CSS custom properties
  - `@yasora/design-system/base.css` — themes, glass levels, TV profile, RTL helpers, reduced motion
  - `@yasora/design-system/components.css` — framework-agnostic component styles
  - `@yasora/design-system/components` — light-DOM Web Components + `yasToast` + `yasSpatialNav`
  - `@yasora/design-system/tokens` — JS/JSON/TS token map
  - `@yasora/design-system/icons/*` — `sprite.svg` and individual SVGs

Load CSS in this exact order:

```html
<link rel="stylesheet" href=".../src/fonts/fonts.css">
<link rel="stylesheet" href=".../dist/css/tokens.css">
<link rel="stylesheet" href=".../src/css/base.css">
<link rel="stylesheet" href=".../src/css/components.css">
<link rel="stylesheet" href="./yasora.overrides.css"> <!-- optional -->
```

To prevent theme flash (FOUC), set `data-theme`, `dir`, `lang`, `data-glass`, and `data-profile` synchronously in `<head>` before styles paint.

## Upgrading

1. Read `CHANGELOG.md` for breaking changes or new tokens.
2. Bump the pinned tag/SHA in the product repo.
3. Run `npm run lint:overrides -- <yasora.overrides.css>`.
4. Run the product's functional, keyboard/D-pad, and visual QA checks in both dark/light and LTR/RTL.

## Controlled override layer

Products may customize **only** these five tokens inside a dedicated `yasora.overrides.css` file:

- `--yas-color-accent` (must be hex, contrast >= 3:1 against theme `color.bg`, theme-scoped)
- `--yas-color-accent-ink` (contrast >= 4.5:1 against `--yas-color-accent`)
- `--yas-font-stack`
- `--yas-radius-md`
- `--yas-glass-bg`

Example (YasNava theme-scoped violet accent):

```css
[data-theme="dark"] {
  --yas-color-accent: #c5b2f2;
  --yas-color-accent-ink: #101116;
}
[data-theme="light"] {
  --yas-color-accent: #5b4bc4;
  --yas-color-accent-ink: #ffffff;
}
```

## Forbidden overrides

`scripts/lint-overrides.mjs` exits `1` on any of:

- Redefining any `--yas-*` token outside the allowlist (e.g., `--yas-color-err`, `--yas-size-target-min`).
- Removing focus outlines (`outline: none` / `0`) on `.yas-*` selectors.
- Shrinking `.yas-*` touch targets below `44px`.
- Using `!important` on `.yas-*` selectors.
- Setting an unscoped accent that fails contrast on either light or dark theme backgrounds, or pairing `--yas-color-accent-ink` with `< 4.5:1` contrast.
