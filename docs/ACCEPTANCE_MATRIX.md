# Acceptance Matrix — Yasora Jasmine Glass (`v0.1.0`)

Allowed statuses ONLY: `PASS`, `FAIL`, `BLOCKED`, `NOT TESTED`, `NOT APPLICABLE`.
Evidence directory: `docs/evidence/` (Orca embedded browser screenshots + playground log) and `tests/e2e/__snapshots__/` (80 Playwright CI visual-regression baselines).

| Platform / Scope | Implementation | Build | Installation | Launch | Core functionality | UI/responsiveness | Accessibility | Security/privacy | Regression tests | Upgrade compatibility | Backup/recovery | Physical-device | Independent QA | Owner acceptance |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Token pipeline (CSS/JS/TS/JSON/Android/Swift) | PASS | PASS | NOT APPLICABLE | NOT APPLICABLE | PASS | NOT APPLICABLE | PASS | PASS | PASS | NOT TESTED | NOT APPLICABLE | NOT APPLICABLE | NOT TESTED | NOT TESTED |
| Web components & CSS library | PASS | PASS | NOT APPLICABLE | NOT APPLICABLE | PASS | PASS | PASS | PASS | PASS | NOT TESTED | NOT APPLICABLE | NOT TESTED | NOT TESTED | NOT TESTED |
| Interactive playground (`http://127.0.0.1:8790/`) | PASS | PASS | NOT APPLICABLE | PASS | PASS | PASS | PASS | PASS | PASS | NOT APPLICABLE | NOT APPLICABLE | NOT TESTED | NOT TESTED | NOT TESTED |
| Android / Android TV token outputs (XML/Kotlin) | PASS | PASS | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | PASS | PASS | NOT TESTED | NOT APPLICABLE | NOT TESTED | NOT TESTED | NOT TESTED |
| Swift / iOS token output | PASS | PASS | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | PASS | PASS | NOT TESTED | NOT APPLICABLE | NOT TESTED | NOT TESTED | NOT TESTED |
| Desktop wrapper mapping (JSON/Tkinter spec) | PASS | PASS | NOT APPLICABLE | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | PASS | NOT TESTED | NOT TESTED | NOT APPLICABLE | NOT TESTED | NOT TESTED | NOT TESTED |
| Product integration (YasNava, YasCareer, YasGuard, YasForma) | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | NOT APPLICABLE | NOT TESTED | NOT TESTED | NOT TESTED |

Evidence notes:
- Unit tests (`npm run test:unit`): 14/14 PASS (schema, theme parity, reproducible build, CSS/Kotlin/Swift coverage, Android ARGB order, WCAG AA contrast, override lint, JSDOM components).
- Playwright CI tooling (`npm run test:e2e`, narrow owner exception): 148/148 PASS (60 axe WCAG2A/2AA/2.1AA/best-practice, 8 behaviour incl. TV D-pad + solid glass + RTL + reduced motion + zero cross-origin fonts, 80 visual regression snapshots across dark/light × LTR/RTL × phone/tablet/desktop/TV).
- Manual Orca embedded browser QA on `http://127.0.0.1:8790/`: 4 screenshots saved in `docs/evidence/orca-01..04-*.png` and inspected; caught and fixed desktop toolbar wrap and RTL player HUD timestamp bidi order (`12:04 / 48:20`).
- Android/iOS/Desktop native builds, physical devices, independent QA, product worker integrations, and owner acceptance remain `NOT TESTED`.
