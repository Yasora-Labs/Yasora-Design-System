# YasNava — Yasora Jasmine Glass v0.1.0 Integration Handoff

- **Package**: `@yasora/design-system` `v0.1.0` (private repo: `Yasora-Labs/Yasora-Design-System`)
- **Commit**: `cbc7aea`
- **Playground QA URL**: `http://127.0.0.1:8790/`

## What to replace

Map generic surfaces, typography, glass levels, chips, cards, popovers, buttons, forms, dialogs, and tabs to `@yasora/design-system` tokens (`dist/css/tokens.css`, `src/fonts/fonts.css`, `src/css/base.css`, `src/css/components.css`, `dist/icons/sprite.svg`). Move product violet accent into a theme-scoped `yasora.overrides.css`.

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

- [ ] Pinned to `@yasora/design-system` v0.1.0 (`cbc7aea`)
- [ ] Dark and light themes verified; contrast >= WCAG AA
- [ ] LTR and RTL layouts verified (logical CSS properties; directional icons use `data-mirror="rtl"`)
- [ ] Reduced motion and solid glass fallback verified
- [ ] `lint-overrides.mjs` reports clean (if using overrides)
- [ ] Existing functional, keyboard/D-pad, and product regression tests still pass
- [ ] Integrate after the current task step and report status + commit SHA
