# Phase 1 — Existing Brand & UI Audit

Audit performed read-only on 2026-12-22 before finalizing `@yasora/design-system` v0.1.0. No product repositories were modified.

| Product / Scope | Existing Implementation | Quality | Reuse in Canonical System | Conflicts / Decisions |
| --- | --- | --- | --- | --- |
| `Yasora-Labs/Yasora-Design-System` (private) | Existing uncommitted v0.1.0 scaffold | Strong base: W3C DTCG tokens, Style Dictionary 5, WC components, self-hosted fonts, icons, playground, unit + e2e specs | **Reused as canonical repo** (no duplicate created) | Fixed port (`8792` -> `8790`), synchronous theme bootstrap, `<main>`/`<h1>` semantics, responsive mobile nav, unslop polish, docs/CI/release/propagate scripts |
| `YasNava` (web client) | Flat top bar, centered pill nav, mobile bottom bar, TV D-pad sidebar, minimal media cards with chips & click-only single-open popover, 64-language self-hosted OFL fonts | High visual & a11y maturity; heavy `!important` overrides tied to product IDs | Reused font subsets (`fonts.css` + `.woff2`), pill nav, media card + chip + click-only single-open popover pattern, TV D-pad spatial focus concept | Generic components only (no product business logic or private source). Violet accent stays in theme-scoped `yasora.overrides.css` |
| `YasCareer` (web UI) | Jasmine Glass UI, gold accent, 5-petal jasmine mark (`#F5F2EB` petals + `#C89B3C` center on `#181B21`) | Clean, cohesive, minimal slop | Adopted 5-petal jasmine mark (`src/icons/jasmine-mark.svg`) and ink/ivory/jasmine-gold palette | Canonical accent standardized to `#c89b3c` (dark) / `#8a640f` (light) for WCAG AA contrast across all surfaces |
| `YasForma` (desktop & Android) | Native desktop UI with Jasmine Glass constants | Clean palette, native implementation (not WebView) | Palette aligns directly with canonical ink ramp | Consume `dist/js/tokens.json` and `dist/android/` natively; do not wrap in WebView |
| `YasGuard` (CLI) | Local-first CLI tool; no web dashboard CSS in baseline | N/A for visual tokens today | Representative status table mock included in playground using `.yas-table` + `.yas-badge` | Future web dashboard consumes `@yasora/design-system` directly |
| `Website` (marketing site) | Deep navy/lavender/gold token set, 4px spacing scale | Clean token discipline | Spacing scale (4px) and lavender accent compatibility (passes `lint-overrides.mjs` when theme-scoped) | May keep lavender primary accent as a documented theme-scoped override or align to canonical tokens |

## Org Repo Check

Verified that `Yasora-Labs/Yasora-Design-System` already existed as a private repository, so it was reused instead of creating a duplicate.
