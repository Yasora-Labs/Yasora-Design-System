# YasCareer — Yasora Jasmine Glass v0.4.0 Integration Handoff

- **Package**: `@yasora/design-system` `v0.4.0` (private repo: `Yasora-Labs/Yasora-Design-System`)
- **Commit**: `d73cbde`
- **Tag**: `v0.4.0`
- **Look**: YasMemora app glass (neutral grey Midnight, 76% glass dark / 82% light, 18px blur, hairline shadows, 8-16px radii, default accent `#7db0b3` dark / `#0f7a70` light) with per-product accent via `data-product` (`src/css/products.css`)
- **Playground QA URL**: `http://127.0.0.1:8790/`

## What to replace

Replace ad-hoc `:root` / `[data-theme="light"]` color, radius, border, glass, button, card, table, and badge CSS rules with `@yasora/design-system` v0.4.0 (`tokens.css`, `fonts.css`, `base.css`, `components.css`) and reuse the canonical 5-petal `jasmine-mark.svg` from `dist/icons/`.

## What to preserve

Preserve ALL job-discovery workflows, local privacy boundaries, keyboard shortcuts, form validation, filters, saved-role state, and existing test assertions. Never weaken tests or remove focus rings.

## Platform notes

The YasMemora app glass look replaces the v0.1 ink + ivory look. Keep the jasmine-gold identity as a product accent: set `data-product="yascareer"` and load `src/css/products.css` (gold `#e0b95e` dark, `#8a640f` light). Remove local `:root` gold/ivory constants.

## Controlled overrides

Only override these five variables in a dedicated `yasora.overrides.css`:
`--yas-color-accent`, `--yas-color-accent-ink`, `--yas-font-stack`, `--yas-radius-md`, `--yas-glass-bg`.
Theme-scope accent overrides with `[data-theme="dark"]` / `[data-theme="light"]`.

Verify before committing (from the design-system repo root, or set `YDS_DIR`):

```sh
node "${YDS_DIR:-.}/scripts/lint-overrides.mjs" <path/to/yasora.overrides.css>
```

## Verification checklist

- [ ] Pinned to `@yasora/design-system` v0.4.0 (`d73cbde`)
- [ ] Dark and light themes verified; contrast >= WCAG AA
- [ ] LTR and RTL layouts verified (logical CSS properties; directional icons use `data-mirror="rtl"`)
- [ ] Reduced motion and solid glass fallback verified
- [ ] `lint-overrides.mjs` reports clean (if using overrides)
- [ ] Existing functional, keyboard/D-pad, and product regression tests still pass
- [ ] Integrate after the current task step and report status + commit SHA
