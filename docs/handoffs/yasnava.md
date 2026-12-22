# YasNava — Yasora Jasmine Glass v0.4.0 Integration Handoff

- **Package**: `@yasora/design-system` `v0.4.0` (private repo: `Yasora-Labs/Yasora-Design-System`)
- **Commit**: `304a966`
- **Tag**: `v0.4.0`
- **Look**: YasMemora app glass (neutral grey Midnight, 76% glass dark / 82% light, 18px blur, hairline shadows, 8-16px radii, default accent `#7db0b3` dark / `#0f7a70` light) with per-product accent via `data-product` (`src/css/products.css`)
- **Playground QA URL**: `http://127.0.0.1:8790/`

## What to replace

NOTHING. YasNava UI is frozen by owner decision: make no visual or CSS change in the YasNava repositories. Jasmine Glass v0.4.0 is based on the YasMemora app glass UI, not on YasNava, so there is nothing for YasNava to adopt.

## What to preserve

Preserve the entire existing YasNava UI as-is, including TV D-pad navigation, media player HUD, multilingual font routing and the click-only card popover.

## Platform notes

No adoption is requested. If YasNava ever opts in, that needs a separate owner decision; there is deliberately no YasNava preset in `src/css/products.css`.

## Controlled overrides

Only override these five variables in a dedicated `yasora.overrides.css`:
`--yas-color-accent`, `--yas-color-accent-ink`, `--yas-font-stack`, `--yas-radius-md`, `--yas-glass-bg`.
Theme-scope accent overrides with `[data-theme="dark"]` / `[data-theme="light"]`.

Verify before committing (from the design-system repo root, or set `YDS_DIR`):

```sh
node "${YDS_DIR:-.}/scripts/lint-overrides.mjs" <path/to/yasora.overrides.css>
```

## Verification checklist

- [ ] Pinned to `@yasora/design-system` v0.4.0 (`304a966`)
- [ ] Dark and light themes verified; contrast >= WCAG AA
- [ ] LTR and RTL layouts verified (logical CSS properties; directional icons use `data-mirror="rtl"`)
- [ ] Reduced motion and solid glass fallback verified
- [ ] `lint-overrides.mjs` reports clean (if using overrides)
- [ ] Existing functional, keyboard/D-pad, and product regression tests still pass
- [ ] Integrate after the current task step and report status + commit SHA
