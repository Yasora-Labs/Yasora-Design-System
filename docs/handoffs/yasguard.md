# YasGuard — Yasora Jasmine Glass v0.4.0 Integration Handoff

- **Package**: `@yasora/design-system` `v0.4.0` (private repo: `Yasora-Labs/Yasora-Design-System`)
- **Commit**: `304a966`
- **Tag**: `v0.4.0`
- **Look**: YasMemora app glass (neutral grey Midnight, 76% glass dark / 82% light, 18px blur, hairline shadows, 8-16px radii, default accent `#7db0b3` dark / `#0f7a70` light) with per-product accent via `data-product` (`src/css/products.css`)
- **Playground QA URL**: `http://127.0.0.1:8790/`

## What to replace

For any web status/dashboard UI or future visual view, consume `@yasora/design-system` v0.4.0 tokens and `.yas-table`, `.yas-badge--ok|--warn|--err|--info`, `.yas-card`, `.yas-nav`, and `.yas-state` classes. Do not add a duplicate local token sheet or custom icon set. Set `data-product="yasguard"` and load `src/css/products.css` for the green accent.

## What to preserve

Preserve ALL CLI commands, local-first storage, exit codes, and security invariants. CLI output stays deterministic plain text/JSON.

## Platform notes

If no web UI exists in the current branch, record the pinned version (`0.4.0`, ref `304a966`) for the dashboard milestone and run `lint-overrides.mjs` when CSS is introduced.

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
