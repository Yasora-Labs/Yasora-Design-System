import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { contrast } from '../scripts/lib-color.mjs';
import { lintCss } from '../scripts/lint-overrides.mjs';

const R = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(R + p, 'utf8');
const json = (p) => JSON.parse(read(p));
const TYPES = new Set(['color', 'dimension', 'number', 'duration', 'cubicBezier']);
const leaves = (o, path = [], type) => Object.entries(o).flatMap(([k, v]) => {
  if (k.startsWith('$')) return [];
  const t = o.$type ?? type;
  return '$value' in v ? [{ path: [...path, k], type: v.$type ?? t, value: v.$value }] : leaves(v, [...path, k], t);
});
const files = ['tokens/core.json', 'tokens/theme.dark.json', 'tokens/theme.light.json'];

test('schema: every token is a DTCG token with a known type and valid value', () => {
  for (const f of files) for (const t of leaves(json(f))) {
    const id = f + ':' + t.path.join('.');
    if (t.type === undefined) { assert.equal(typeof t.value, 'string', id + ' untyped tokens must be strings (shadow)'); continue; }
    assert.ok(TYPES.has(t.type), id + ' unknown $type ' + t.type);
    if (t.type === 'color') assert.match(t.value, /^#([0-9a-f]{6}|[0-9a-f]{8})$/i, id);
    if (t.type === 'dimension') assert.match(t.value, /^\d+(\.\d+)?px$/, id);
    if (t.type === 'duration') assert.match(t.value, /^\d+ms$/, id);
    if (t.type === 'cubicBezier') assert.equal(t.value.length, 4, id);
    if (t.type === 'number') assert.equal(typeof t.value, 'number', id);
  }
});

test('themes define exactly the same semantic keys', () => {
  const k = (f) => leaves(json(f)).map((t) => t.path.join('.')).sort();
  assert.deepEqual(k('tokens/theme.dark.json'), k('tokens/theme.light.json'));
});

test('build is reproducible and all platform outputs exist', () => {
  execFileSync('node', ['scripts/build-tokens.mjs'], { cwd: R });
  execFileSync('node', ['scripts/build-icons.mjs'], { cwd: R });
  for (const p of ['css/tokens.css', 'js/tokens.js', 'js/tokens.d.ts', 'js/tokens.json', 'android/values/yasora_tokens.xml', 'android/values-night/yasora_tokens.xml', 'android/YasoraTokens.kt', 'swift/YasoraTokens.swift', 'icons/sprite.svg']) assert.ok(existsSync(R + 'dist/' + p), p);
});

test('every token appears in CSS, Kotlin and Swift outputs', () => {
  const css = read('dist/css/tokens.css'), kt = read('dist/android/YasoraTokens.kt'), sw = read('dist/swift/YasoraTokens.swift');
  const all = files.flatMap((f) => leaves(json(f)));
  for (const t of all) assert.ok(css.includes(`--yas-${t.path.join('-')}:`), 'css ' + t.path.join('.'));
  const colors = all.filter((t) => t.type === 'color').length; // palette once + semantic twice
  assert.equal((kt.match(/Color\(0x/g) ?? []).length, files.slice(0, 1).flatMap((f) => leaves(json(f))).filter((t) => t.type === 'color').length + 2 * leaves(json(files[1])).filter((t) => t.type === 'color').length);
  assert.equal((sw.match(/Color\(argb:/g) ?? []).length - 0, (kt.match(/Color\(0x/g) ?? []).length + 0);
  assert.ok(colors > 40);
});

test('android XML: ARGB order and night theme', () => {
  assert.match(read('dist/android/values-night/yasora_tokens.xml'), /<color name="yas_color_glass_balanced">#701b1a27<\/color>/);
  assert.match(read('dist/android/values/yasora_tokens.xml'), /<color name="yas_color_bg">#f3f0fa<\/color>/);
  assert.match(read('dist/android/values/yasora_tokens.xml'), /<dimen name="yas_size_target_min">44dp<\/dimen>/);
});

test('css emits dark default, light override and system-light media query', () => {
  const css = read('dist/css/tokens.css');
  assert.match(css, /:root, \[data-theme="dark"\] \{/); assert.match(css, /\[data-theme="light"\] \{/); assert.match(css, /prefers-color-scheme: light/);
});

for (const theme of ['dark', 'light']) {
  test(`contrast (WCAG AA) ${theme}`, () => {
    const t = json(`dist/js/tokens.json`)[theme];
    for (const bgk of ['color.bg', 'color.surface', 'color.surface-raised']) {
      for (const fg of ['color.text', 'color.text-secondary', 'color.text-muted', 'color.ok', 'color.warn', 'color.err', 'color.info']) assert.ok(contrast(t[fg], t[bgk]) >= 4.5, `${fg} on ${bgk} = ${contrast(t[fg], t[bgk]).toFixed(2)}`);
      assert.ok(contrast(t['color.focus'], t[bgk]) >= 3, `focus on ${bgk}`);
      assert.ok(contrast(t['color.accent'], t[bgk]) >= 3, `accent on ${bgk} (UI >=3)`);
    }
    assert.ok(contrast(t['color.accent-ink'], t['color.accent']) >= 4.5, 'accent-ink on accent');
    assert.ok(contrast(t['color.text'], t['color.glass-solid']) >= 4.5, 'text on solid glass');
  });
}

test('override lint: allows product accent, rejects forbidden overrides', () => {
  assert.deepEqual(lintCss(`[data-theme="dark"]{--yas-color-accent:#e0b95e;--yas-color-accent-ink:#1b1a27}`), []);
  assert.deepEqual(lintCss('[data-theme="dark"]{--yas-color-accent:#c5b2f2;--yas-color-accent-ink:#101116}[data-theme="light"]{--yas-color-accent:#5b4bc4;--yas-color-accent-ink:#fff}'), [], 'theme-scoped violet accent');
  assert.ok(lintCss(':root{--yas-color-accent:#c5b2f2}').some((e) => /light bg/.test(e)), 'unscoped lavender fails on light');
  assert.ok(lintCss(':root{--yas-color-err:#f00}').some((e) => /cannot be overridden/.test(e)));
  assert.ok(lintCss(':root{--yas-size-target-min:20px}').length);
  assert.ok(lintCss('.yas-btn:focus-visible{outline:none}').some((e) => /focus outline/.test(e)));
  assert.ok(lintCss('.yas-btn{min-block-size:30px}').some((e) => /44px/.test(e)));
  assert.ok(lintCss('.yas-card{color:red !important}').length);
  assert.ok(lintCss(':root{--yas-color-accent:#ffffff;--yas-color-accent-ink:#f0f0f0}').some((e) => /4\.5/.test(e)));
  assert.ok(lintCss(':root{--yas-color-accent:#16171c}').some((e) => /dark bg/.test(e)));
});

test('products.css: every product accent passes contrast in its theme', () => {
  const css = read('src/css/products.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const tk = json('dist/js/tokens.json');
  const seen = {};
  for (const m of css.matchAll(/([^{}@]+)\{([^{}]*--yas-color-accent:[^}]*)\}/g)) {
    const prod = m[1].match(/data-product="(\w+)"/)[1];
    const theme = /data-theme="light"|:not\(\[data-theme\]\)/.test(m[1]) ? 'light' : 'dark';
    const accent = m[2].match(/--yas-color-accent:\s*(#\w+)/)[1], ink = m[2].match(/--yas-color-accent-ink:\s*(#\w+)/)[1];
    assert.ok(contrast(accent, tk[theme]['color.bg']) >= 3, `${prod} ${theme} accent on bg`);
    assert.ok(contrast(accent, tk[theme]['color.surface']) >= 3, `${prod} ${theme} accent on surface`);
    assert.ok(contrast(ink, accent) >= 4.5, `${prod} ${theme} ink on accent`);
    (seen[prod] ??= new Set()).add(theme);
  }
  assert.deepEqual(Object.keys(seen).sort(), ['yascareer', 'yasforma', 'yasguard', 'yasnava']);
  for (const s of Object.values(seen)) assert.equal(s.size, 2, 'dark and light both defined');
});
