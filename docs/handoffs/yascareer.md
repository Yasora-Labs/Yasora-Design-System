# YasCareer — Yasora Jasmine Glass v0.1.0 Integration Handoff

- **Package**: `@yasora/design-system` `v0.1.0` (private repo: `Yasora-Labs/Yasora-Design-System`)
- **Commit**: `uncommitted`
- **Target worker dispatch**: `ctx_893c0f175813`
- **Playground QA URL**: `http://127.0.0.1:8790/`

## What to replace

Replace ad-hoc `:root` / `[data-theme="light"]` color, radius, border, glass, button, card, table, and badge CSS rules in `src/yascareer/static/styles.css` with `@yasora/design-system` v0.1.0 (`tokens.css`, `fonts.css`, `base.css`, `components.css`) and reuse the canonical 5-petal `jasmine-mark.svg` from `dist/icons/`.

## What to preserve

Preserve ALL YasCareer job-discovery workflows, local privacy boundaries, keyboard shortcuts, form validation, filters, saved-role state, and existing test assertions. Never weaken tests or remove focus rings.

## Platform notes

YasCareer already aligns with the canonical ink + ivory + jasmine-gold accent (`#c89b3c` dark / `#8a640f` light), so no accent override is required unless you need a scoped adjustment checked by `lint-overrides.mjs`.

## Controlled overrides

Only override these five variables in a dedicated `yasora.overrides.css`:
`--yas-color-accent`, `--yas-color-accent-ink`, `--yas-font-stack`, `--yas-radius-md`, `--yas-glass-bg`.
Theme-scope accent overrides with `[data-theme="dark"]` / `[data-theme="light"]`.

Verify before committing:

```sh
node /Users/USER/Developer/YasoraLabs-Public/Yasora-Design-System/scripts/lint-overrides.mjs <path/to/yasora.overrides.css>
```

## Verification checklist

- [ ] Pinned to `@yasora/design-system` v0.1.0 (`uncommitted`)
- [ ] Dark and light themes verified; contrast >= WCAG AA
- [ ] LTR and RTL layouts verified (logical CSS properties; directional icons use `data-mirror="rtl"`)
- [ ] Reduced motion and solid glass fallback verified
- [ ] `lint-overrides.mjs` reports clean (if using overrides)
- [ ] Existing functional, keyboard/D-pad, and product regression tests still pass
- [ ] Integrate after your current task step and report status + commit SHA
