# YasNava — Yasora Jasmine Glass v0.2.0 Integration Handoff

- **Package**: `@yasora/design-system` `v0.2.0` (private repo: `Yasora-Labs/Yasora-Design-System`)
- **Commit**: `2b32180`
- **Tag**: `v0.2.0`
- **Look**: Optical Glass (obsidian + lavender, 44% glass, 28px blur, aurora, 18-32px radii) with per-product accent via `data-product` (`src/css/products.css`)
- **Playground QA URL**: `http://127.0.0.1:8790/`

## What to replace

Map generic surfaces, typography, glass levels, chips, cards, popovers, buttons, forms, dialogs, and tabs to `@yasora/design-system` tokens (`dist/css/tokens.css`, `src/fonts/fonts.css`, `src/css/base.css`, `src/css/components.css`, `dist/icons/sprite.svg`). The base look is Optical Glass (obsidian `#1b1a27`, lavender `#b69aff` / `#7353be`), so YasNava needs no accent override: set `data-product="yasnava"` (or omit it). Opt into the aurora backdrop with class `yas-aurora` on the app shell.

## What to preserve

Preserve ALL existing TV D-pad navigation, spatial focus order, media player transport/HUD controls, subtitle/audio controls, multilingual font routing, click-only single-open card popover semantics, and backend behaviour.

## Platform notes

For Android/TV native modules, consume `dist/android/values/yasora_tokens.xml`, `dist/android/values-night/yasora_tokens.xml`, and `dist/android/YasoraTokens.kt`. Use `data-profile="tv"` on web TV shells so glass automatically falls back to solid and targets scale to 56px.

## Controlled overrides

Only override these five variables in a dedicated `yasora.overrides.css`:
`--yas-color-accent`, `--yas-color-accent-ink`, `--yas-font-stack`, `--yas-radius-md`, `--yas-glass-bg`.
Theme-scope accent overrides with `[data-theme="dark"]` / `[data-theme="light"]`.

Verify before committing (from the design-system repo root, or set `YDS_DIR`):

```sh
node "${YDS_DIR:-.}/scripts/lint-overrides.mjs" <path/to/yasora.overrides.css>
```

## Verification checklist

- [ ] Pinned to `@yasora/design-system` v0.2.0 (`2b32180`)
- [ ] Dark and light themes verified; contrast >= WCAG AA
- [ ] LTR and RTL layouts verified (logical CSS properties; directional icons use `data-mirror="rtl"`)
- [ ] Reduced motion and solid glass fallback verified
- [ ] `lint-overrides.mjs` reports clean (if using overrides)
- [ ] Existing functional, keyboard/D-pad, and product regression tests still pass
- [ ] Integrate after the current task step and report status + commit SHA
