# Components & Accessibility Specification

All components use CSS logical properties (`inline-size`, `block-size`, `padding-inline`, `margin-block`, `inset-inline-start`) so RTL mirrors automatically without duplicate stylesheets. Directional icons carry `data-mirror="rtl"` and flip via `transform: scaleX(-1)`.

## Custom elements (`src/components/index.js`)

| API | Pattern | Keyboard & Focus | ARIA |
| --- | --- | --- | --- |
| `<yas-popover>` | Click-only, single-open popover (never opens on hover) | `Enter`/`Space` toggles, `Escape` closes and returns focus to `[data-yas-trigger]`, outside click closes | `aria-haspopup="dialog"`, `aria-controls`, `aria-expanded` |
| `<yas-tabs>` | WAI-ARIA APG tabs with roving `tabindex` | `ArrowRight`/`ArrowLeft` (reversed in RTL), `Home`/`End`, wraps | `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby` |
| `<yas-menu>` | Menu button + dropdown list | `ArrowDown` opens, arrows wrap skipping `aria-disabled="true"`, `Home`/`End`, `Enter`/`Space` activates, `Escape` closes and returns focus | `aria-haspopup="menu"`, `aria-expanded`, `role="menu"`, `role="menuitem"` |
| `<yas-dialog>` | Wrapper around native `<dialog>` | Native modal focus trap, backdrop click closes, `Escape` closes, focus returns to opener | `aria-labelledby` on `<dialog>` |
| `<yas-tooltip>` | Hover + focus tooltip | Shows on `mouseenter`/`focusin`, hides on `mouseleave`/`focusout`/`Escape` | `role="tooltip"`, `aria-describedby` on trigger |
| `yasToast({ text, kind, timeout })` | Polite live region toasts | Dismiss button (`aria-label="Dismiss"`); error toasts persist until dismissed unless `timeout` set | `role="status"` (info/ok/warn), `role="alert"` (err), `aria-live="polite"` |
| `yasSpatialNav(root, selector)` | TV 10-foot D-pad spatial navigation | Arrow keys move focus to nearest candidate favoring axis alignment, scrolls nearest into view | Native focus ring (`4px` solid under `[data-profile="tv"]`) |

## CSS-only components (`src/css/components.css`)

- Buttons: `.yas-btn` with `--primary`, `--ghost`, `--danger`, `--icon`; states: hover, `:focus-visible`, `:active`, `:disabled`/`[aria-disabled="true"]`, `[aria-busy="true"]`
- Forms: `.yas-field`, `.yas-label`, `.yas-input`, `.yas-select`, `.yas-textarea`, `.yas-check`, `.yas-switch`, `.yas-help`, `.yas-error` (`[aria-invalid="true"]`)
- Cards: `.yas-card`, `.yas-card--glass`, `.yas-media-card`, `.yas-chip`
- Navigation: `.yas-nav`, `.yas-nav__item`, `.yas-sidebar`
- Data: `.yas-search`, `.yas-filters`, `.yas-filter`, `.yas-table-wrap`, `.yas-table`
- Feedback: `.yas-badge` (`--ok`, `--warn`, `--err`, `--info`, `--neutral`), `.yas-state` (`--error`), `.yas-skeleton`, `.yas-loader`, `.yas-progress`
- Player HUD: `.yas-hud`, `.yas-hud__row` (generic transport bar; no product business logic)

## Accessibility invariants

- Contrast >= 4.5:1 for body, secondary, muted, semantic text, `accent-ink` on `accent`, and text on `glass-solid`.
- Contrast >= 3:1 for focus ring and UI `accent` against `bg`/`surface`/`surface-raised`.
- Minimum target size `44px` on web/touch and `56px` under `[data-profile="tv"]`.
- Visible solid focus ring (`3px` web, `4px` TV).
- `@media (prefers-reduced-motion: reduce)` collapses transitions and animations to `0.01ms`.
- `@media (prefers-reduced-transparency: reduce)`, unsupported `backdrop-filter`, and `[data-profile="tv"]` automatically switch glass surfaces to solid opaque fallback.
- `@media (forced-colors: active)` preserves `Highlight` focus outlines and `CanvasText` borders.
