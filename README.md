# Yasora Jasmine Glass Design System

Licensed under [AGPL-3.0](LICENSE). Bundled fonts (Inter, Noto Sans) keep their own SIL OFL-1.1 licence; see `src/fonts/NOTICES.txt` and `src/fonts/OFL-1.1.txt`.

The official, centralized, independently versioned design system for Yasora Labs products (`@yasora/design-system`, currently **private** until owner approval).

## Playground

Local interactive QA URL: **http://127.0.0.1:8790/**

```sh
npm run serve
```

Inspect every token, theme (`dark` / `light`), direction (`ltr` / `rtl`), glass level (`subtle` / `balanced` / `strong` / `solid`), viewport (`full`, `1280`, `820`, `390`, `1920` TV 10-foot), language sample, and representative product views (YasNava browse + player HUD, YasCareer dashboard, YasGuard status table, YasForma convert/preview).

## Quick commands

| Command | Purpose |
| --- | --- |
| `npm run build` | Generate CSS, JS/TS/JSON, Android XML/Compose, Swift tokens and SVG icon sprite |
| `npm run test:unit` | Token schema, theme parity, WCAG AA contrast, override lint, and JSDOM component tests |
| `npm run test:e2e` | Playwright a11y (axe), behaviour, and visual-regression snapshots (CI tooling exception) |
| `npm run test:e2e:update` | Update visual regression snapshots intentionally |
| `npm run lint:overrides -- <file.css>` | Validate a product's `yasora.overrides.css` |
| `npm run serve` | Serve the interactive playground on `http://127.0.0.1:8790/` |
| `npm run propagate` | Regenerate per-product integration handoffs under `docs/handoffs/` |
| `npm run release -- <patch\|minor\|major\|x.y.z>` | Verify tests, bump version, update changelog, regenerate handoffs (no auto-publish) |

## Repository layout

- `tokens/` — W3C DTCG source tokens (`core.json`, `theme.dark.json`, `theme.light.json`)
- `dist/` — generated platform outputs (`css/`, `js/`, `android/`, `swift/`, `icons/`)
- `src/css/` — `base.css` (theme/glass/TV/RTL/reduced-motion layer) and `components.css` (logical CSS components)
- `src/components/index.js` — light-DOM Web Components (`<yas-popover>`, `<yas-tabs>`, `<yas-menu>`, `<yas-dialog>`, `<yas-tooltip>`, `yasToast`, `yasSpatialNav`)
- `src/fonts/` — self-hosted multilingual OFL font subsets (zero runtime remote fetches)
- `src/icons/` — single-stroke icon set + canonical 5-petal `jasmine-mark.svg`
- `playground/` — interactive design-system playground app
- `tests/` — unit tests and Playwright a11y/behaviour/visual-regression suites
- `docs/` — audit, consumption, components, platform adapters, change management, acceptance matrix, and product handoffs

## Documentation

- [Audit](docs/AUDIT.md)
- [Consumption & Overrides](docs/CONSUMPTION.md)
- [Components & Accessibility](docs/COMPONENTS.md)
- [Platform Adapters](docs/PLATFORM_ADAPTERS.md)
- [Change Management](docs/CHANGE_MANAGEMENT.md)
- [Acceptance Matrix](docs/ACCEPTANCE_MATRIX.md)
- [Changelog](CHANGELOG.md)

## Visual QA note

Automated visual-regression and axe tests inside this repository use headless Playwright as CI test tooling only. Manual visual QA uses a regular browser at `http://127.0.0.1:8790/`.
