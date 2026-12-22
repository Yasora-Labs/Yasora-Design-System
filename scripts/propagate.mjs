// Generates deterministic per-product integration handoff files under docs/handoffs/.
// Never edits other product repositories directly; one writer per repo.
// Usage: node scripts/propagate.mjs [--print <product>]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('..', import.meta.url).pathname;
const pkg = JSON.parse(readFileSync(ROOT + 'package.json', 'utf8'));
let sha = 'uncommitted';
try { sha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim(); } catch {}

const PRODUCTS = [
  {
    id: 'yasnava',
    name: 'YasNava',
    replace: 'NOTHING. YasNava UI is frozen by owner decision: make no visual or CSS change in the YasNava repositories. Jasmine Glass v' + pkg.version + ' is based on the YasMemora app glass UI, not on YasNava, so there is nothing for YasNava to adopt.',
    preserve: 'Preserve the entire existing YasNava UI as-is, including TV D-pad navigation, media player HUD, multilingual font routing and the click-only card popover.',
    notes: 'No adoption is requested. If YasNava ever opts in, that needs a separate owner decision; there is deliberately no YasNava preset in `src/css/products.css`.',
  },
  {
    id: 'yascareer',
    name: 'YasCareer',
    replace: 'Replace ad-hoc `:root` / `[data-theme="light"]` color, radius, border, glass, button, card, table, and badge CSS rules with `@yasora/design-system` v' + pkg.version + ' (`tokens.css`, `fonts.css`, `base.css`, `components.css`) and reuse the canonical 5-petal `jasmine-mark.svg` from `dist/icons/`.',
    preserve: 'Preserve ALL job-discovery workflows, local privacy boundaries, keyboard shortcuts, form validation, filters, saved-role state, and existing test assertions. Never weaken tests or remove focus rings.',
    notes: 'The YasMemora app glass look replaces the v0.1 ink + ivory look. Keep the jasmine-gold identity as a product accent: set `data-product="yascareer"` and load `src/css/products.css` (gold `#e0b95e` dark, `#8a640f` light). Remove local `:root` gold/ivory constants.',
  },
  {
    id: 'yasguard',
    name: 'YasGuard',
    replace: 'For any web status/dashboard UI or future visual view, consume `@yasora/design-system` v' + pkg.version + ' tokens and `.yas-table`, `.yas-badge--ok|--warn|--err|--info`, `.yas-card`, `.yas-nav`, and `.yas-state` classes. Do not add a duplicate local token sheet or custom icon set. Set `data-product="yasguard"` and load `src/css/products.css` for the green accent.',
    preserve: 'Preserve ALL CLI commands, local-first storage, exit codes, and security invariants. CLI output stays deterministic plain text/JSON.',
    notes: 'If no web UI exists in the current branch, record the pinned version (`' + pkg.version + '`, ref `' + sha + '`) for the dashboard milestone and run `lint-overrides.mjs` when CSS is introduced.',
  },
  {
    id: 'yasforma',
    name: 'YasForma',
    replace: 'Align native desktop palette constants with `dist/js/tokens.json` (YasMemora app glass dark/light neutral ramps plus semantic colors; accent blue `#7db4ee` dark, `#1f5fa8` light) and align Android resources with `dist/android/values*/yasora_tokens.xml` and `dist/android/YasoraTokens.kt`. Use `dist/icons/jasmine-mark.svg` as the canonical mark.',
    preserve: 'Preserve ALL document conversion workflows, desktop packaging, file dialogs, progress reporting, and error recovery.',
    notes: 'Native desktop and Android implementations should follow the same visual language via native token mapping (see `docs/PLATFORM_ADAPTERS.md`), not by wrapping a WebView.',
  },
];

const dir = ROOT + 'docs/handoffs';
mkdirSync(dir, { recursive: true });

for (const p of PRODUCTS) {
  const md = `# ${p.name} — Yasora Jasmine Glass v${pkg.version} Integration Handoff

- **Package**: \`@yasora/design-system\` \`v${pkg.version}\` (private repo: \`Yasora-Labs/Yasora-Design-System\`)
- **Commit**: \`${sha}\`
- **Tag**: \`v${pkg.version}\`
- **Look**: YasMemora app glass (neutral grey Midnight, 76% glass dark / 82% light, 18px blur, hairline shadows, 8-16px radii, default accent \`#7db0b3\` dark / \`#0f7a70\` light) with per-product accent via \`data-product\` (\`src/css/products.css\`)
- **Playground QA URL**: \`http://127.0.0.1:8790/\`

## What to replace

${p.replace}

## What to preserve

${p.preserve}

## Platform notes

${p.notes}

## Controlled overrides

Only override these five variables in a dedicated \`yasora.overrides.css\`:
\`--yas-color-accent\`, \`--yas-color-accent-ink\`, \`--yas-font-stack\`, \`--yas-radius-md\`, \`--yas-glass-bg\`.
Theme-scope accent overrides with \`[data-theme="dark"]\` / \`[data-theme="light"]\`.

Verify before committing (from the design-system repo root, or set \`YDS_DIR\`):

\`\`\`sh
node "\${YDS_DIR:-.}/scripts/lint-overrides.mjs" <path/to/yasora.overrides.css>
\`\`\`

## Verification checklist

- [ ] Pinned to \`@yasora/design-system\` v${pkg.version} (\`${sha}\`)
- [ ] Dark and light themes verified; contrast >= WCAG AA
- [ ] LTR and RTL layouts verified (logical CSS properties; directional icons use \`data-mirror="rtl"\`)
- [ ] Reduced motion and solid glass fallback verified
- [ ] \`lint-overrides.mjs\` reports clean (if using overrides)
- [ ] Existing functional, keyboard/D-pad, and product regression tests still pass
- [ ] Integrate after the current task step and report status + commit SHA
`;
  writeFileSync(`${dir}/${p.id}.md`, md);
}

const printIdx = process.argv.indexOf('--print');
if (printIdx !== -1 && process.argv[printIdx + 1]) {
  const id = process.argv[printIdx + 1];
  console.log(readFileSync(`${dir}/${id}.md`, 'utf8'));
} else {
  console.log(`handoffs: wrote ${PRODUCTS.length} files to docs/handoffs/ for v${pkg.version} (${sha})`);
}
