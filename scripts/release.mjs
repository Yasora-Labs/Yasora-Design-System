// Semver release helper (no automatic publish, no force push, no visibility change).
// Usage: node scripts/release.mjs <patch|minor|major|x.y.z> [--dry-run]
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = new URL('..', import.meta.url).pathname;
const arg = process.argv[2];
const dryRun = process.argv.includes('--dry-run');
if (!arg) {
  console.error('usage: node scripts/release.mjs <patch|minor|major|x.y.z> [--dry-run]');
  process.exit(2);
}

const pkgPath = ROOT + 'package.json';
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
const cur = pkg.version;
const [maj, min, pat] = cur.split('.').map(Number);

let next;
if (arg === 'patch') next = `${maj}.${min}.${pat + 1}`;
else if (arg === 'minor') next = `${maj}.${min + 1}.0`;
else if (arg === 'major') next = `${maj + 1}.0.0`;
else if (/^\d+\.\d+\.\d+$/.test(arg)) next = arg;
else {
  console.error(`invalid version or bump: ${arg}`);
  process.exit(2);
}

const date = new Date().toISOString().slice(0, 10);
console.log(`release: ${cur} -> ${next}${dryRun ? ' (dry run)' : ''}`);
if (dryRun) {
  console.log('would run: build, test:unit, test:e2e, update package.json, playground/index.html, CHANGELOG.md, and docs/handoffs/');
  process.exit(0);
}

// Ensure tests pass before bumping.
execFileSync('npm', ['run', 'build'], { cwd: ROOT, stdio: 'inherit' });
execFileSync('npm', ['run', 'test:unit'], { cwd: ROOT, stdio: 'inherit' });
execFileSync('npm', ['run', 'test:e2e'], { cwd: ROOT, stdio: 'inherit' });

pkg.version = next;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

const pgPath = ROOT + 'playground/index.html';
const pg = readFileSync(pgPath, 'utf8');
writeFileSync(pgPath, pg.replace(/(id="ver">v)[^<]+/, `$1${next}`));

const clPath = ROOT + 'CHANGELOG.md';
const cl = readFileSync(clPath, 'utf8');
const entry = `## v${next} (${date})\n\n- Describe changes here before committing.\n\n`;
writeFileSync(clPath, cl.replace(/^(# Changelog\s*\n\n)/, `$1${entry}`));

execFileSync('node', ['scripts/propagate.mjs'], { cwd: ROOT, stdio: 'inherit' });
console.log(`\nNext manual steps (never auto-published):\n  git add -A && git commit -m "release: v${next}"\n  git tag v${next}\n  git push origin main --tags`);
