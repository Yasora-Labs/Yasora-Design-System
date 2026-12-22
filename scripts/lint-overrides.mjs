// Product override lint. A product may restyle ONLY via its override file (default yasora.overrides.css) and only the ALLOWED tokens.
// Usage: node scripts/lint-overrides.mjs <css-file...>   Exit 1 on any violation. See docs/CONSUMPTION.md.
import { readFileSync } from 'node:fs';
import { contrast } from './lib-color.mjs';
import { tokens } from '../dist/js/tokens.js';

export const ALLOWED = ['--yas-color-accent', '--yas-color-accent-ink', '--yas-font-stack', '--yas-radius-md', '--yas-glass-bg'];
const hex = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

export function lintCss(css, file = 'css') {
  const errors = [];
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '');
  // 1. Any redefinition of a --yas-* variable must be on the allowed list.
  for (const m of stripped.matchAll(/(--yas-[a-z0-9-]+)\s*:\s*([^;}]+)/gi)) {
    if (!ALLOWED.includes(m[1])) errors.push(`${file}: ${m[1]} is a shared token and cannot be overridden (allowed: ${ALLOWED.join(', ')})`);
  }
  // 2. Never restyle shared component internals or kill focus/motion safeguards.
  if (/\.yas-[a-z_-]+[^{]*\{[^}]*outline\s*:\s*(none|0)/i.test(stripped)) errors.push(`${file}: removes focus outline on a .yas-* component`);
  if (/\.yas-[a-z_-]+[^{]*\{[^}]*(min-)?(block-size|height)\s*:\s*(\d+)px/i.test(stripped)) {
    for (const m of stripped.matchAll(/\.yas-[a-z_-]+[^{]*\{[^}]*?(?:min-block-size|min-height)\s*:\s*(\d+)px/gi)) if (Number(m[1]) < 44) errors.push(`${file}: shrinks a .yas-* target below 44px`);
  }
  if (/!important/.test(stripped) && /\.yas-/.test(stripped)) errors.push(`${file}: !important on .yas-* selectors is forbidden`);
  // 3. Accent overrides are checked per theme scope: [data-theme=light] -> light, [data-theme=dark] -> dark, anything else -> both.
  for (const blk of stripped.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const accent = blk[2].match(/--yas-color-accent\s*:\s*([^;}\s]+)/i)?.[1];
    const ink = blk[2].match(/--yas-color-accent-ink\s*:\s*([^;}\s]+)/i)?.[1];
    if (accent && !hex.test(accent)) { errors.push(`${file}: accent must be a hex color`); continue; }
    const themes = /data-theme=["']?light/.test(blk[1]) ? ['light'] : /data-theme=["']?dark/.test(blk[1]) ? ['dark'] : ['dark', 'light'];
    if (accent && ink && hex.test(ink) && contrast(ink, accent) < 4.5) errors.push(`${file}: accent-ink on accent is ${contrast(ink, accent).toFixed(2)}:1 (< 4.5)`);
    if (accent) for (const th of themes) if (contrast(accent, tokens[th]['color.bg']) < 3) errors.push(`${file}: accent ${accent} on ${th} bg is ${contrast(accent, tokens[th]['color.bg']).toFixed(2)}:1 (< 3 for UI); scope it with [data-theme="${th}"]`);
  }
  return errors;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const files = process.argv.slice(2); if (!files.length) { console.error('usage: lint-overrides.mjs <css...>'); process.exit(2); }
  const errs = files.flatMap((f) => lintCss(readFileSync(f, 'utf8'), f));
  errs.forEach((e) => console.error('✗ ' + e)); console.log(errs.length ? `${errs.length} violation(s)` : 'override lint: clean'); process.exit(errs.length ? 1 : 0);
}
