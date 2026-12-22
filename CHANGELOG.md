# Changelog

All notable changes to `@yasora/design-system` follow Semantic Versioning.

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
