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
    dispatch: 'ctx_28d26971e7cd',
    replace: 'Map generic surfaces, typography, glass levels, chips, cards, popovers, buttons, forms, dialogs, and tabs to `@yasora/design-system` tokens (`dist/css/tokens.css`, `src/fonts/fonts.css`, `src/css/base.css`, `src/css/components.css`, `dist/icons/sprite.svg`). Move YasNava violet accent (`#c5b2f2` dark / `#5b4bc4` light) into a theme-scoped `yasora.overrides.css`.',
    preserve: 'Preserve ALL YasNava product behaviour: TV D-pad sidebar layout and spatial focus order, media player transport/HUD controls, subtitle/audio tracks, PiP/speed controls, 64-language font routing, click-only single-open card popover semantics, and all existing backend/playback logic. Do NOT copy YasNava private source back into the design system repo.',
    notes: 'For Android/TV native modules, consume `dist/android/values/yasora_tokens.xml`, `dist/android/values-night/yasora_tokens.xml`, and `dist/android/YasoraTokens.kt`. Use `data-profile="tv"` on web TV shells so glass automatically falls back to solid and targets scale to 56px.',
  },
  {
    id: 'yascareer',
    name: 'YasCareer',
    dispatch: 'ctx_893c0f175813',
    replace: 'Replace ad-hoc `:root` / `[data-theme="light"]` color, radius, border, glass, button, card, table, and badge CSS rules in `src/yascareer/static/styles.css` with `@yasora/design-system` v' + pkg.version + ' (`tokens.css`, `fonts.css`, `base.css`, `components.css`) and reuse the canonical 5-petal `jasmine-mark.svg` from `dist/icons/`.',
    preserve: 'Preserve ALL YasCareer job-discovery workflows, local privacy boundaries, keyboard shortcuts, form validation, filters, saved-role state, and existing test assertions. Never weaken tests or remove focus rings.',
    notes: 'YasCareer already aligns with the canonical ink + ivory + jasmine-gold accent (`#c89b3c` dark / `#8a640f` light), so no accent override is required unless you need a scoped adjustment checked by `lint-overrides.mjs`.',
  },
  {
    id: 'yasguard',
    name: 'YasGuard',
    dispatch: 'ctx_f745debaa617',
    replace: 'For any web status/dashboard UI or future visual view, consume `@yasora/design-system` v' + pkg.version + ' tokens and `.yas-table`, `.yas-badge--ok|--warn|--err|--info`, `.yas-card`, `.yas-nav`, and `.yas-state` classes. Do not add a duplicate local token sheet or custom icon set.',
    preserve: 'Preserve ALL YasGuard MIT-licensed CLI commands, lock/coordination protocol, local-first storage, exit codes, and security invariants. CLI-only output stays deterministic plain text/JSON.',
    notes: 'If YasGuard currently has no web UI in your active branch, record the pinned version (`' + pkg.version + '`, ref `' + sha + '`) in docs for the dashboard milestone and run `lint-overrides.mjs` when CSS is introduced.',
  },
  {
    id: 'yasforma',
    name: 'YasForma',
    dispatch: 'ctx_a14cc3cb86dd',
    replace: 'Align desktop Tkinter palette constants in `src/yasora_studio/app.py` with `dist/js/tokens.json` (canonical Jasmine Glass dark/light ink ramp + ivory/gold semantic colors) and align Android resources with `dist/android/values*/yasora_tokens.xml` and `dist/android/YasoraTokens.kt`. Use `dist/icons/jasmine-mark.svg` as the canonical mark.',
    preserve: 'Preserve ALL YasForma document conversion workflows (MarkItDown upstream), Ollama optional integration, desktop packaging, file dialogs, progress reporting, and error recovery.',
    notes: 'Native Tkinter and Android implementations should follow the same visual language via native token mapping (see `docs/PLATFORM_ADAPTERS.md`), not by wrapping a WebView.',
  },
];

const dir = ROOT + 'docs/handoffs';
mkdirSync(dir, { recursive: true });

for (const p of PRODUCTS) {
  const md = `# ${p.name} — Yasora Jasmine Glass v${pkg.version} Integration Handoff

- **Package**: \`@yasora/design-system\` \`v${pkg.version}\` (private repo: \`Yasora-Labs/Yasora-Design-System\`)
- **Commit**: \`${sha}\`
- **Target worker dispatch**: \`${p.dispatch}\`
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

Verify before committing:

\`\`\`sh
node /Users/USER/Developer/YasoraLabs-Public/Yasora-Design-System/scripts/lint-overrides.mjs <path/to/yasora.overrides.css>
\`\`\`

## Verification checklist

- [ ] Pinned to \`@yasora/design-system\` v${pkg.version} (\`${sha}\`)
- [ ] Dark and light themes verified; contrast >= WCAG AA
- [ ] LTR and RTL layouts verified (logical CSS properties; directional icons use \`data-mirror="rtl"\`)
- [ ] Reduced motion and solid glass fallback verified
- [ ] \`lint-overrides.mjs\` reports clean (if using overrides)
- [ ] Existing functional, keyboard/D-pad, and product regression tests still pass
- [ ] Integrate after your current task step and report status + commit SHA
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
