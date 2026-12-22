# Platform Adapters & Token Mapping

Native platforms implement the same Yasora Jasmine Glass visual language natively rather than embedding a WebView by default. All outputs are generated from `tokens/*.json` by `npm run build`.

## Web (CSS + Web Components)

- Outputs: `dist/css/tokens.css`, `dist/js/tokens.js`, `dist/js/tokens.d.ts`, `dist/icons/sprite.svg`
- Profiles: `data-theme="dark|light"`, `data-glass="subtle|balanced|strong|solid"`, `data-profile="tv"`, `dir="ltr|rtl"`
- Fonts: self-hosted via `src/fonts/fonts.css` (no runtime CDN requests).

## Android & Android TV (XML + Jetpack Compose)

- XML outputs:
  - `dist/android/values/yasora_tokens.xml` (light colors + dimensions in `dp`/`sp`)
  - `dist/android/values-night/yasora_tokens.xml` (dark colors, ARGB hex order `#AARRGGBB`)
- Compose output: `dist/android/YasoraTokens.kt` (`YasoraCore`, `YasoraDark`, `YasoraLight` objects with `Color(0xAARRGGBB)`, `.dp`, `.sp`, `CubicBezierEasing`).
- TV rules:
  - Use opaque `glassSolid` surface instead of runtime blur (performance at 10-foot).
  - Minimum focusable target `targetTv` (`56.dp`).
  - Focus ring width `4.dp` using `focus` color.
  - Keep DPAD directional focus order explicit and predictable across rails/sidebars.

## Desktop wrappers (Tkinter, native apps)

- Consume `dist/js/tokens.json` (read JSON at build/load time or copy constants during version bumps).
- Example Tkinter mapping (YasForma):
  - `BG = tokens[theme]["color.bg"]`
  - `SURFACE = tokens[theme]["color.surface"]`
  - `RAISED = tokens[theme]["color.surface-raised"]`
  - `TEXT = tokens[theme]["color.text"]`
  - `SECONDARY = tokens[theme]["color.text-secondary"]`
  - `MUTED = tokens[theme]["color.text-muted"]`
  - `ACCENT = tokens[theme]["color.accent"]`
  - `ACCENT_INK = tokens[theme]["color.accent-ink"]`
- Native wrappers that render web content (e.g., Tauri/Electron/Capacitor) load the Web CSS/WC layer directly with local bundled fonts.

## Apple / SwiftUI

- Output: `dist/swift/YasoraTokens.swift` (`YasoraCore`, `YasoraDark`, `YasoraLight` enums + `Color(argb:)` initializer).
- Respect system `accessibilityReduceMotion` and `accessibilityReduceTransparency` (switch glass panels to `glassSolid`).
