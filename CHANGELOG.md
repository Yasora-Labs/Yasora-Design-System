# Changelog

All notable changes to `@yasora/design-system` follow Semantic Versioning.

## v0.4.0 (2026-12-22)

- **App look, not website look.** v0.3 used the YasMemora website teal-slate surfaces; v0.4 uses the real app default (Midnight and Snow themes in `src/core/themes.ts` and `web/src/index.css`, read only), with oklch neutrals converted to hex.
- Dark: bg `#070707` (oklch 0.13), card `#0f0f0f`, raised `#1d1d1d`, text `#f5f5f5`, muted `#989898`, border white 9%, accent `#7db0b3`, accent ink `#1b1b1a`, glass 76% card, app 4-layer hairline shadows. Light (Snow): bg `#ffffff`, surface `#f6f6f5`, text `#1b1b1a`, muted `#6b6b68`, border `#e9e9e6`, glass 82%.
- Deviations for AA, documented in the token descriptions: light accent `#0f7a70` (the app Teal preset `#13897f` darkened to 4.5:1 with white; the app paints a custom hex unchanged in both schemes) and light focus `#6b6b68` (the app ring `#b4b4b0` is under 3:1). Dark text-secondary `#c7c7c7` is derived between the app foreground and muted text.
- Palette keys: `sand-*`, `canvas`, `mineral-300|500` removed; `ink-*` are now neutral, `snow-*`, `mist-50`, `charcoal`, `mineral-400|700` added.
- Per-product accents (YasCareer, YasGuard, YasForma) kept with contrast tests; accent ink on dark is `#1b1b1a`. YasNava and YasMemora are untouched.

## v0.3.0 (2026-12-22)

- **Look now matches YasMemora**, replacing v0.2 Optical Glass (YasNava-based). Values come from the YasMemora app and site CSS (read only): dark bg `#101314` / card `#191d1f` / raised `#282f31`, light bg `#faf9f5` / card `#fffefa`, text `#f5f5ef` / `#151b1b`, accent `#7db0b3` (dark) / `#286d68` (light), focus `#a8dcd7` / `#286d68`.
- Glass: 82% card colour, blur 8/18/20px, saturate 1.1/1.45/1.5, hairline shadows (0.5px ring, tight drop, top shine). Radii 8/10/12/16px. Aurora removed (YasMemora is matte).
- Palette keys: `lilac-*` to `sand-*`, `lavender-*` to `mineral-*`, new `canvas`.
- `products.css` keeps per-product accents for YasCareer (gold), YasGuard (green) and YasForma (blue); the YasNava preset is removed because YasNava is unchanged.
- Baselines and evidence regenerated. Breaking for consumers: re-pin to `v0.3.0`.

## v0.2.0 (2026-12-22)

- **Optical Glass look** replaces the v0.1 ink/ivory/gold palette: obsidian `#1b1a27`, lavender `#b69aff` (dark) / `#7353be` (light), 44% glass (`glass-balanced`), 28px blur, aurora backdrop (`.yas-aurora`, tokens `color.aurora-a|b`), radii 12/18/24/32 (`radius.sm|md|lg|xl`). Heading weight is now 600.
- **Per-product accent**: `src/css/products.css` (`data-product="yasnava|yascareer|yasguard|yasforma"`) changes only `--yas-color-accent` and `--yas-color-accent-ink`, contrast-tested in both themes.
- Playground gains a product-accent switch and the aurora backdrop; all visual baselines regenerated; evidence screenshots refreshed.
- Palette keys renamed: `ivory-*` to `lilac-*`, `violet-*` and `gold-500` replaced by `lavender-*` (`gold-300|700` kept for YasCareer).
- Security: removed internal tooling names from docs and config (F-01) and verified no absolute local paths remain in docs or scripts (F-02).
- Breaking for consumers: re-pin to `v0.2.0` and re-check any overrides, because surfaces, radii and glass opacity all change.

## v0.1.0 (2026-12-22)

- Initial canonical release of **Yasora Jasmine Glass** (private repository).
- W3C DTCG token source (`tokens/core.json`, `tokens/theme.dark.json`, `tokens/theme.light.json`) built via Style Dictionary 5 into CSS variables, JS/TS/JSON, Android XML (`values/` and `values-night/`), Jetpack Compose Kotlin, and SwiftUI outputs.
- Light and dark semantic themes with WCAG AA verified contrast; four glass levels (`subtle`, `balanced`, `strong`, `solid`) with automatic solid fallback for TV profile, unsupported `backdrop-filter`, and `prefers-reduced-transparency`.
- Self-hosted multilingual OFL font stack (Inter, Vazirmatn, Noto Sans Arabic/Indic/SEA/Armenian/Georgian/Ethiopic/Hebrew/CJK UI subsets) with zero runtime remote font fetches.
- Single-stroke icon set (`dist/icons/sprite.svg`) plus canonical 5-petal `jasmine-mark.svg`.
- Framework-agnostic light-DOM Web Components (`<yas-popover>`, `<yas-tabs>`, `<yas-menu>`, `<yas-dialog>`, `<yas-tooltip>`) plus `yasToast()` and `yasSpatialNav()` (TV D-pad spatial navigation).
- Controlled product override layer with `scripts/lint-overrides.mjs`.
- Interactive playground served on `http://127.0.0.1:8790/` with theme, direction, glass, viewport (including TV 1920), language sampler, and representative YasNava, YasCareer, YasGuard, and YasForma views.
- Fixed synchronous theme bootstrap in `playground/preview.html`, explicit foreground color on card/table/glass surfaces, single `<main>` + `<h1>` semantics per preview page, and responsive mobile section selector in `playground/index.html`.
- Added unit tests, Playwright axe/behaviour/visual-regression matrix, CI workflow, release helper, propagation helper, and documentation suite.
