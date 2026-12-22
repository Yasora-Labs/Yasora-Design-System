# YasGuard — Yasora Jasmine Glass v0.1.0 Integration Handoff

- **Package**: `@yasora/design-system` `v0.1.0` (private repo: `Yasora-Labs/Yasora-Design-System`)
- **Commit**: `uncommitted`
- **Target worker dispatch**: `ctx_f745debaa617`
- **Playground QA URL**: `http://127.0.0.1:8790/`

## What to replace

For any web status/dashboard UI or future visual view, consume `@yasora/design-system` v0.1.0 tokens and `.yas-table`, `.yas-badge--ok|--warn|--err|--info`, `.yas-card`, `.yas-nav`, and `.yas-state` classes. Do not add a duplicate local token sheet or custom icon set.

## What to preserve

Preserve ALL YasGuard MIT-licensed CLI commands, lock/coordination protocol, local-first storage, exit codes, and security invariants. CLI-only output stays deterministic plain text/JSON.

## Platform notes

If YasGuard currently has no web UI in your active branch, record the pinned version (`0.1.0`, ref `uncommitted`) in docs for the dashboard milestone and run `lint-overrides.mjs` when CSS is introduced.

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
