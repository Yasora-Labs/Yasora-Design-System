# YasForma — Yasora Jasmine Glass v0.4.0 Integration Handoff

- **Package**: `@yasora/design-system` `v0.4.0` (private repo: `Yasora-Labs/Yasora-Design-System`)
- **Commit**: `d73cbde`
- **Tag**: `v0.4.0`
- **Look**: YasMemora app glass (neutral grey Midnight, 76% glass dark / 82% light, 18px blur, hairline shadows, 8-16px radii, default accent `#7db0b3` dark / `#0f7a70` light) with per-product accent via `data-product` (`src/css/products.css`)
- **Playground QA URL**: `http://127.0.0.1:8790/`

## What to replace

Align native desktop palette constants with `dist/js/tokens.json` (YasMemora app glass dark/light neutral ramps plus semantic colors; accent blue `#7db4ee` dark, `#1f5fa8` light) and align Android resources with `dist/android/values*/yasora_tokens.xml` and `dist/android/YasoraTokens.kt`. Use `dist/icons/jasmine-mark.svg` as the canonical mark.

## What to preserve

Preserve ALL document conversion workflows, desktop packaging, file dialogs, progress reporting, and error recovery.

## Platform notes

Native desktop and Android implementations should follow the same visual language via native token mapping (see `docs/PLATFORM_ADAPTERS.md`), not by wrapping a WebView.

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
