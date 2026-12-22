# YasCareer — Yasora Jasmine Glass v0.1.0 Integration Handoff

- **Package**: `@yasora/design-system` `v0.1.0` (private repo: `Yasora-Labs/Yasora-Design-System`)
- **Commit**: `cbc7aea`
- **Playground QA URL**: `http://127.0.0.1:8790/`

## What to replace

Replace ad-hoc `:root` / `[data-theme="light"]` color, radius, border, glass, button, card, table, and badge CSS rules with `@yasora/design-system` v0.1.0 (`tokens.css`, `fonts.css`, `base.css`, `components.css`) and reuse the canonical 5-petal `jasmine-mark.svg` from `dist/icons/`.

## What to preserve

Preserve ALL job-discovery workflows, local privacy boundaries, keyboard shortcuts, form validation, filters, saved-role state, and existing test assertions. Never weaken tests or remove focus rings.

## Platform notes

YasCareer already aligns with the canonical ink + ivory + jasmine-gold accent, so no accent override is required unless a theme-scoped adjustment checked by `lint-overrides.mjs` is needed.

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
