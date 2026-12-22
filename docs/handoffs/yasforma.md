# YasForma — Yasora Jasmine Glass v0.1.0 Integration Handoff

- **Package**: `@yasora/design-system` `v0.1.0` (private repo: `Yasora-Labs/Yasora-Design-System`)
- **Commit**: `uncommitted`
- **Target worker dispatch**: `ctx_a14cc3cb86dd`
- **Playground QA URL**: `http://127.0.0.1:8790/`

## What to replace

Align desktop Tkinter palette constants in `src/yasora_studio/app.py` with `dist/js/tokens.json` (canonical Jasmine Glass dark/light ink ramp + ivory/gold semantic colors) and align Android resources with `dist/android/values*/yasora_tokens.xml` and `dist/android/YasoraTokens.kt`. Use `dist/icons/jasmine-mark.svg` as the canonical mark.

## What to preserve

Preserve ALL YasForma document conversion workflows (MarkItDown upstream), Ollama optional integration, desktop packaging, file dialogs, progress reporting, and error recovery.

## Platform notes

Native Tkinter and Android implementations should follow the same visual language via native token mapping (see `docs/PLATFORM_ADAPTERS.md`), not by wrapping a WebView.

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
