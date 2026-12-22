# Change Management & Propagation Loop

All visual changes to Yasora Jasmine Glass flow through one loop:

```text
tokens/ or src/ edit
  -> npm run build
  -> inspect in playground (http://127.0.0.1:8790/) via Orca browser
  -> npm run test:unit && npm run test:e2e (update snapshots intentionally if visual change is approved)
  -> npm run release -- <patch|minor|major>   (verifies tests, bumps version, updates CHANGELOG, regenerates docs/handoffs/)
  -> commit, tag, push private main (no public release / visibility change without owner approval)
  -> send handoff markdown from docs/handoffs/<product>.md to each product worker
  -> verify each product's override lint, theme/RTL parity, and regression tests
```

## Rules

- Single writer per repository. Never edit product repos directly from a design-system task.
- Product-specific behavior (TV D-pad, player transport, document conversion, CLI exit codes) must stay untouched when swapping visual tokens.
- Keep `Yasora-Labs/Yasora-Design-System` **private** and unpublished until explicit owner approval.
- Regenerate handoff files deterministically with `npm run propagate`.
