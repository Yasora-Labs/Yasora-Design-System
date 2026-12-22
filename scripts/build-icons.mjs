// One icon set (src/icons/*.svg, 24px, stroke=currentColor) -> dist/icons/sprite.svg. The jasmine mark is filled, so it is kept out of the stroke sprite style.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
mkdirSync(root + 'dist/icons', { recursive: true });
const symbols = readdirSync(root + 'src/icons').filter((f) => f.endsWith('.svg')).sort().map((f) => {
  const name = f.slice(0, -4); const s = readFileSync(root + 'src/icons/' + f, 'utf8');
  const inner = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const stroke = name === 'jasmine-mark' ? '' : ' fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"';
  return `<symbol id="${name}" viewBox="0 0 24 24"${stroke}>${inner}</symbol>`;
});
writeFileSync(root + 'dist/icons/sprite.svg', `<svg xmlns="http://www.w3.org/2000/svg">\n${symbols.join('\n')}\n</svg>\n`);
for (const f of readdirSync(root + 'src/icons')) copyFileSync(root + 'src/icons/' + f, root + 'dist/icons/' + f);
console.log(`icons: ${symbols.length}`);
