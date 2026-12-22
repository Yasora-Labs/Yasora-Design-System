// Playground preview. Every interface is built only from generic design-system components and synthetic data.
import { tokens } from '/dist/js/tokens.js';
import { yasToast, yasSpatialNav } from '/src/components/index.js';

const q = new URLSearchParams(location.search);
const s = q.get('s') ?? 'colors';
const de = document.documentElement;
de.dataset.theme = q.get('theme') ?? 'dark';
de.dir = q.get('dir') ?? 'ltr';
de.lang = q.get('lang') ?? 'en';
de.dataset.glass = q.get('glass') ?? 'balanced';
const PRODUCTS = ['yasnava', 'yascareer', 'yasguard', 'yasforma'];
const product = q.get('product') || PRODUCTS.find((p) => s.startsWith(p));
if (product) de.dataset.product = product;
if (q.get('profile') === 'tv') de.dataset.profile = 'tv';

const ic = (n, extra = '') => `<svg class="yas-icon" aria-hidden="true" ${extra}><use href="/dist/icons/sprite.svg#${n}"/></svg>`;
const mir = (n) => ic(n, 'data-mirror="rtl"');
const head = (title, lead) => `<h1 class="pv-title">${title}</h1><p class="pv-lead">${lead}</p>`;
const sec = (title, body, note = '') => `<section class="pv-sec"><h2>${title}</h2>${note ? `<p class="yas-help">${note}</p>` : ''}${body}</section>`;
const backdrop = (inner, cls = '') => `<div class="pv-backdrop ${cls}">${inner}</div>`;
const wrap = (inner) => `<main class="pv-page">${inner}</main>`;

const SAMPLES = {
  en: ['English', 'Browse the library and continue watching. 1234567890'],
  de: ['Deutsch', 'Durchsuche die Bibliothek und sieh weiter. Größe ß ü ä ö'],
  fa: ['فارسی', 'کتابخانه را مرور کنید و تماشا را ادامه دهید. ۰۱۲۳۴۵۶۷۸۹'],
  ar: ['العربية', 'تصفح المكتبة وتابع المشاهدة. ٠١٢٣٤٥٦٧٨٩'],
  hi: ['हिन्दी', 'लाइब्रेरी ब्राउज़ करें और देखना जारी रखें।'],
  ja: ['日本語', 'ライブラリを閲覧して、続きを再生します。'],
  ko: ['한국어', '라이브러리를 둘러보고 이어서 시청하세요.'],
  zh: ['中文', '浏览资料库并继续观看。'],
  th: ['ไทย', 'เรียกดูคลังและดูต่อจากที่ค้างไว้'],
  he: ['עברית', 'עיין בספרייה והמשך לצפות. 1234'],
  ru: ['Русский', 'Просмотрите библиотеку и продолжите просмотр.'],
  el: ['Ελληνικά', 'Περιηγηθείτε στη βιβλιοθήκη και συνεχίστε.'],
};
const RTL = new Set(['fa', 'ar', 'he']);

const sections = {
  colors() {
    const group = (title, prefix) => `<h3>${title}</h3><div class="pv-swatches">${Object.entries(tokens.core).filter(([k]) => k.startsWith(prefix)).map(([k, v]) => `<div class="pv-sw"><i style="background:${v}"></i><b>${k.split('.').pop()}</b><code dir="ltr">${v}</code></div>`).join('')}</div>`;
    const activeTheme = de.dataset.theme === 'light' ? 'light' : 'dark';
    const sem = Object.keys(tokens.dark).filter((k) => k.startsWith('color.')).map((k) => `<div class="pv-sw"><i style="background:var(--yas-${k.replace(/\./g, '-')})"></i><b>${k.slice(6)}</b><code dir="ltr">${tokens[activeTheme][k]}</code></div>`).join('');
    return wrap(
      head('Colors', 'One ink neutral ramp, three text roles, and jasmine gold as the quiet accent across light and dark themes')
      + sec('Semantic colors (current theme)', `<div class="pv-swatches">${sem}</div>`, 'Components consume semantic tokens only; product overrides are checked by lint-overrides.mjs.')
      + sec('Brand palette', group('Primitives', 'color.palette'))
    );
  },
  type() {
    const sizes = Object.entries(tokens.core).filter(([k]) => k.startsWith('font.size.')).map(([k, v]) => `<div class="pv-type" style="font-size:${v}"><span class="yas-help">${k.split('.').pop()} · ${v}</span><br>The quiet jasmine opens at dusk</div>`).join('');
    return wrap(
      head('Typography', 'Self-hosted Inter, Vazirmatn, and Noto subsets with zero runtime network requests')
      + sec('Type scale', sizes)
      + sec('Weights', ['regular', 'medium', 'bold'].map((w) => `<p style="font-weight:${tokens.core['font.weight.' + w]};margin:0 0 8px">${w} ${tokens.core['font.weight.' + w]}: Jasmine Glass</p>`).join(''))
      + sec('Numerals', '<p class="yas-num">Tabular: 0123456789 · 1,234.50 · ۰۱۲۳۴۵۶۷۸۹ · ٠١٢٣٤٥٦٧٨٩</p>', 'Persian and Arabic-Indic numerals render via Vazirmatn and Noto Arabic; mixed digits isolate with .yas-num.')
    );
  },
  glass() {
    const level = (l) => `<div class="yas-glass pv-glass" data-glass="${l}"><b>${l}</b><span class="pv-glass-meta">blur ${l === 'solid' ? '0px' : tokens.core['glass.blur.' + l]}</span></div>`;
    return wrap(
      head('Glass and elevation', 'Four translucent levels with automatic solid fallback for TV, reduced transparency, and legacy engines')
      + sec('Glass levels over a structured backdrop', backdrop(['subtle', 'balanced', 'strong', 'solid'].map(level).join('')))
      + sec('Elevation', `<div class="pv-row"><div class="yas-card">Card shadow</div><div class="yas-card" style="box-shadow:var(--yas-shadow-popover)">Popover shadow</div></div>`)
    );
  },
  buttons() {
    const row = (cls, label) => `<div class="pv-row"><button class="yas-btn ${cls}">${label}</button><button class="yas-btn ${cls}" disabled>Disabled</button><button class="yas-btn ${cls}" aria-busy="true">Loading</button></div>`;
    return wrap(
      head('Buttons and forms', 'Minimum 44px touch targets (56px on TV profile) with default, hover, focus, active, disabled, loading, and error states')
      + sec('Buttons', row('yas-btn--primary', 'Primary') + row('', 'Secondary') + row('yas-btn--ghost', 'Ghost') + row('yas-btn--danger', 'Danger') + `<div class="pv-row"><button class="yas-btn yas-btn--icon" aria-label="Settings">${ic('settings')}</button><button class="yas-btn yas-btn--icon" aria-label="Next">${mir('chevron-right')}</button><button class="yas-btn yas-btn--primary">${ic('download')} Download</button></div>`)
      + sec('Form controls', `<form class="pv-form" onsubmit="return false"><label class="yas-field"><span class="yas-label">Name</span><input class="yas-input" placeholder="Full name"></label>
        <label class="yas-field"><span class="yas-label">Email</span><input class="yas-input" aria-invalid="true" aria-describedby="e1" value="not-an-email"><span class="yas-error" id="e1">Enter a valid address.</span></label>
        <label class="yas-field"><span class="yas-label">Disabled</span><input class="yas-input" disabled value="Locked"></label>
        <label class="yas-field"><span class="yas-label">Output format</span><select class="yas-select"><option>Markdown</option><option>Plain text</option></select></label>
        <label class="yas-field"><span class="yas-label">Notes</span><textarea class="yas-textarea" placeholder="Optional context"></textarea><span class="yas-help">Helper text</span></label>
        <label class="yas-check"><input type="checkbox" checked> Remember choice</label><label class="yas-check"><input type="checkbox" class="yas-switch" checked role="switch"> Auto-update</label><label class="yas-check"><input type="checkbox" class="yas-switch" disabled role="switch"> Locked switch</label></form>`)
    );
  },
  cards() {
    const card = (t, desc, chips) => `<yas-popover><div class="yas-media-card"><div class="yas-media-card__chips">${chips}</div><button class="yas-media-card__open" data-yas-trigger><div class="yas-media-card__art">${ic('play')}</div><p class="yas-media-card__title">${t}</p></button><div class="yas-popover__panel"><b>${t}</b><p class="yas-help">${desc}</p><button class="yas-btn yas-btn--primary">${ic('play')} Open</button></div></div></yas-popover>`;
    const chip = (c, v) => `<span class="yas-chip" style="--chip:${c}"><span class="yas-chip__dot"></span>${v}</span>`;
    return wrap(
      head('Cards and popover', 'Generic media cards with rating chips and the click-only single-open popover pattern')
      + sec('Media card and popover', `<div class="yas-grid-media">${card('Harbour Lights', 'Coastal documentary, 48 min. Demo entry.', chip('#e0b95e', '8.1') + chip('#6fd0a0', '7.9'))}${card('A Long Title That Wraps Onto Two Lines And Is Clamped', 'Clamped title test item. Demo entry.', chip('#f08a93', '91%'))}${card('Quiet Orbit', 'Short science feature, 34 min. Demo entry.', chip('#e0b95e', '7.4'))}</div>`, 'Click opens the panel; clicking another closes the first; Escape or outside click closes it. Hover never opens.')
      + sec('Plain and glass cards', `<div class="pv-row">${backdrop(`<div class="yas-card--glass pv-glass">Glass card</div>`)}<div class="yas-card">Surface card</div></div>`)
    );
  },
  navigation() {
    const items = (cur) => ['Home', 'Library', 'Search', 'Settings'].map((t, i) => `<a class="yas-nav__item" href="#" ${i === cur ? 'aria-current="page"' : ''}>${ic(['home', 'file', 'search', 'settings'][i])}${t}</a>`).join('');
    return wrap(
      head('Navigation and tabs', 'Centered pill nav, sidebar, reading-direction-aware tabs, progress bar, and semantic badges')
      + sec('Nav pill', `<nav class="yas-nav" aria-label="Primary">${items(0)}</nav>`)
      + sec('Sidebar', `<nav class="yas-sidebar" aria-label="Sidebar" style="border:1px solid var(--yas-color-border);border-radius:var(--yas-radius-md)">${items(1)}</nav>`)
      + sec('Tabs', `<yas-tabs><div role="tablist" aria-label="Demo"><button role="tab" aria-selected="true">Overview</button><button role="tab">Activity</button><button role="tab">Settings</button></div><div role="tabpanel">Overview panel content</div><div role="tabpanel">Activity panel content</div><div role="tabpanel">Settings panel content</div></yas-tabs>`, 'Arrow keys follow reading direction (reversed in RTL); Home and End jump to the ends.')
      + sec('Progress and badges', `<progress class="yas-progress" max="100" value="62" aria-label="Progress"></progress><div class="pv-row" style="margin-top:12px"><span class="yas-badge yas-badge--ok">${ic('check')}Healthy</span><span class="yas-badge yas-badge--warn">${ic('warning')}Degraded</span><span class="yas-badge yas-badge--err">${ic('error')}Failed</span><span class="yas-badge yas-badge--info">${ic('info')}Info</span><span class="yas-badge yas-badge--neutral">Idle</span></div>`)
    );
  },
  overlays() {
    return wrap(
      head('Dialog, menu, toast, tooltip', 'Native modal dialog, keyboard-navigable menu, polite/alert toasts, and accessible tooltips')
      + sec('Dialog', `<yas-dialog id="dlg"><dialog aria-labelledby="dt"><h2 id="dt">Delete this item?</h2><p>This demo action cannot be undone.</p><div class="yas-dialog__actions"><button class="yas-btn" data-yas-close>Cancel</button><button class="yas-btn yas-btn--danger" data-yas-close>Delete</button></div></dialog></yas-dialog><button class="yas-btn" id="open-dlg">Open dialog</button>`)
      + sec('Menu', `<yas-menu><button class="yas-btn" data-yas-trigger>Actions ${ic('chevron-right', 'style="transform:rotate(90deg)"')}</button><ul class="yas-menu" role="menu"><li role="menuitem">Rename</li><li role="menuitem">Duplicate</li><li role="menuitem" aria-disabled="true">Archive (disabled)</li></ul></yas-menu>`, 'Arrow keys, Home/End, Escape; focus returns to the trigger.')
      + sec('Toasts', `<div class="pv-row">${['info', 'ok', 'warn', 'err'].map((k) => `<button class="yas-btn" data-toast="${k}">${k}</button>`).join('')}</div>`)
      + sec('Tooltip', `<yas-tooltip text="Opens the settings panel"><button class="yas-btn yas-btn--icon" aria-label="Settings">${ic('settings')}</button></yas-tooltip>`)
    );
  },
  data() {
    const rows = [['Atlas sync', 'ok', '2m ago', '98'], ['Index rebuild', 'warn', '14m ago', '71'], ['Export job', 'err', '1h ago', '0'], ['Cleanup', 'neutral', '3h ago', '100']].map(([n, k, t, p]) => `<tr><td>${n}</td><td><span class="yas-badge yas-badge--${k}">${k}</span></td><td>${t}</td><td class="yas-num">${p}%</td></tr>`).join('');
    return wrap(
      head('Tables and filters', 'Search bar, toggle filters, and tabular status data')
      + sec('Search and filters', `<div class="yas-stack"><div class="yas-search">${ic('search')}<input class="yas-input" type="search" placeholder="Search" aria-label="Search"></div><div class="yas-filters" role="group" aria-label="Filters"><button class="yas-btn yas-filter" aria-pressed="true">All</button><button class="yas-btn yas-filter" aria-pressed="false">Active</button><button class="yas-btn yas-filter" aria-pressed="false">Failed</button></div></div>`)
      + sec('Table', `<div class="yas-table-wrap"><table class="yas-table"><caption class="yas-visually-hidden">Jobs</caption><thead><tr><th>Name</th><th>Status</th><th>Last run</th><th>Score</th></tr></thead><tbody>${rows}</tbody></table></div>`)
    );
  },
  states() {
    return wrap(
      head('Loading, empty, error', 'Feedback states with calm typography and reduced-motion support')
      + sec('Loading', `<div class="pv-row"><svg class="yas-loader" role="img" aria-label="Loading"><use href="/dist/icons/sprite.svg#jasmine-mark"/></svg><div style="flex:1;min-inline-size:200px" class="yas-stack"><div class="yas-skeleton" style="block-size:14px;inline-size:60%"></div><div class="yas-skeleton" style="block-size:14px"></div><div class="yas-skeleton" style="block-size:14px;inline-size:80%"></div></div></div>`)
      + sec('Empty', `<div class="yas-state">${ic('file')}<p class="yas-state__title">Nothing here yet</p><span>Add your first item to get started.</span><button class="yas-btn yas-btn--primary">Add item</button></div>`)
      + sec('Error', `<div class="yas-state yas-state--error" role="alert">${ic('error')}<p class="yas-state__title">Could not load</p><span>Check the connection and try again.</span><button class="yas-btn">Retry</button></div>`)
    );
  },
  languages() {
    return wrap(
      head('Language sampler', 'Self-hosted fallback chain covering Latin, Persian/Arabic (with native numerals), Indic, SEA, Hebrew, Cyrillic, Greek, and CJK')
      + sec('Multilingual font stack', `<div class="yas-stack">${Object.entries(SAMPLES).map(([l, [n, t]]) => `<div class="yas-card" lang="${l}" dir="${RTL.has(l) ? 'rtl' : 'ltr'}"><span class="yas-help" dir="ltr" lang="en">${l} · ${n}</span><div style="font-size:var(--yas-font-size-lg)">${t}</div></div>`).join('')}</div>`)
    );
  },
  'yasnava-browse'() {
    const posters = ['Harbour Lights', 'Quiet Orbit', 'Winter Atlas', 'Paper Moons', 'The Long Quay', 'Ember Road', 'Glass Tide', 'Night Ferry'];
    const chip = (c, v) => `<span class="yas-chip" style="--chip:${c}"><span class="yas-chip__dot"></span>${v}</span>`;
    return `<div class="pv-page"><div class="pv-app">${topbar(0)}<main class="pv-main"><h1 class="pv-title">Continue watching</h1><p class="pv-lead">Representative media browse shell built from generic Jasmine Glass cards and demo entries</p><div class="yas-grid-media">${posters.map((t, i) => `<yas-popover><div class="yas-media-card"><div class="yas-media-card__chips">${chip('#e0b95e', (6 + i / 4).toFixed(1))}</div><button class="yas-media-card__open" data-yas-trigger data-yas-focus><div class="yas-media-card__art">${ic('play')}</div><p class="yas-media-card__title">${t}</p></button><div class="yas-popover__panel"><b>${t}</b><p class="yas-help">Demo catalog entry used for layout and keyboard verification.</p></div></div></yas-popover>`).join('')}</div></main></div></div>`;
  },
  'yasnava-player'() {
    return wrap(
      head('Player HUD', 'Generic transport bar with TV D-pad spatial navigation and solid glass fallback under TV profile')
      + backdrop(`<div class="pv-player"><div class="yas-glass yas-hud" style="max-inline-size:760px;inline-size:100%"><div class="yas-hud__row yas-hud__row--spread"><b>Harbour Lights · S1 E3</b><span class="yas-num yas-help" dir="ltr">12:04 / 48:20</span></div><progress class="yas-progress" max="100" value="25" aria-label="Seek"></progress><div class="yas-hud__row yas-hud__row--spread"><div class="yas-hud__row"><button class="yas-btn yas-btn--icon yas-btn--ghost" aria-label="Previous">${mir('chevron-left')}</button><button class="yas-btn yas-btn--primary yas-btn--icon" aria-label="Pause" data-yas-focus>${ic('pause')}</button><button class="yas-btn yas-btn--icon yas-btn--ghost" aria-label="Next">${mir('chevron-right')}</button></div><div class="yas-hud__row"><button class="yas-btn yas-btn--icon yas-btn--ghost" aria-label="Volume">${ic('volume')}</button><button class="yas-btn yas-btn--icon yas-btn--ghost" aria-label="Settings">${ic('settings')}</button><button class="yas-btn yas-btn--icon yas-btn--ghost" aria-label="Fullscreen">${ic('fullscreen')}</button></div></div></div></div>`, 'pv-tall')
    );
  },
  yascareer() {
    const kpi = (n, v, d) => `<div class="yas-card"><span class="yas-help">${n}</span><div class="pv-kpi-val yas-num">${v}</div><div class="pv-kpi-delta">${d}</div></div>`;
    return `<div class="pv-page"><div class="pv-app">${topbar(1)}<main class="pv-main"><h1 class="pv-title">Career dashboard</h1><p class="pv-lead">Representative workspace metrics and role table using demo data</p><div class="pv-kpis">${kpi('Saved roles', '24', '4 added this week')}${kpi('Match rate', '82%', '+3% vs last month')}${kpi('Interviews', '3', '1 scheduled next week')}${kpi('Drafts', '7', '2 ready to review')}</div><div class="yas-table-wrap" style="margin-top:16px"><table class="yas-table"><thead><tr><th>Role</th><th>Company</th><th>Match</th></tr></thead><tbody><tr><td>Platform engineer</td><td>Example GmbH</td><td class="yas-num">91%</td></tr><tr><td>Data analyst</td><td>Sample AG</td><td class="yas-num">77%</td></tr><tr><td>Frontend lead</td><td>Northwind Studio</td><td class="yas-num">84%</td></tr></tbody></table></div></main></div></div>`;
  },
  yasguard() {
    const r = [['agent-alpha', 'ok', 'clear', 'src/ui'], ['agent-beta', 'warn', 'overlap', 'src/api'], ['agent-gamma', 'err', 'conflict', 'docs']].map(([n, k, lbl, p]) => `<tr><td>${n}</td><td><span class="yas-badge yas-badge--${k}">${lbl}</span></td><td><code>${p}</code></td></tr>`).join('');
    return `<div class="pv-page"><div class="pv-app">${topbar(2)}<main class="pv-main"><h1 class="pv-title">Coordination status</h1><p class="pv-lead">Representative agent lock and overlap view using demo data</p><div class="yas-table-wrap"><table class="yas-table"><thead><tr><th>Agent</th><th>Status</th><th>Scope</th></tr></thead><tbody>${r}</tbody></table></div></main></div></div>`;
  },
  yasforma() {
    return `<div class="pv-page"><div class="pv-app">${topbar(3)}<main class="pv-main"><h1 class="pv-title">Convert document</h1><p class="pv-lead">Representative convert and preview split view using demo data</p><div class="pv-split"><div class="yas-card yas-stack"><div class="yas-state">${ic('upload')}<p class="yas-state__title">Drop a document</p><span>PDF, DOCX, or PPTX · demo preview</span></div><label class="yas-field"><span class="yas-label">Output</span><select class="yas-select"><option>Markdown</option></select></label><button class="yas-btn yas-btn--primary">Convert</button></div><div class="yas-card"><b>Preview</b><pre class="pv-pre"># Quarterly summary\n\n- Revenue up 4% vs prior quarter\n- Two open review items</pre></div></div></main></div></div>`;
  },
};

function topbar(cur) {
  const items = ['Home', 'Dashboard', 'Status', 'Convert'].map((t, i) => `<a class="yas-nav__item" href="#" ${i === cur ? 'aria-current="page"' : ''}>${t}</a>`).join('');
  return `<header class="pv-top"><span class="pv-mark">${ic('jasmine-mark')}<span>Yasora</span></span><nav class="yas-nav" aria-label="Primary">${items}</nav><div class="yas-row"><button class="yas-btn yas-btn--icon yas-btn--ghost" aria-label="Search">${ic('search')}</button><button class="yas-btn yas-btn--icon yas-btn--ghost" aria-label="Account">${ic('user')}</button></div></header>`;
}

const fn = sections[s] ?? sections.colors;
document.getElementById('root').innerHTML = fn();
document.title = `Preview: ${s}`;
document.getElementById('open-dlg')?.addEventListener('click', () => document.getElementById('dlg').open());
document.querySelectorAll('[data-toast]').forEach((b) => b.addEventListener('click', () => yasToast({ text: `${b.dataset.toast} notification`, kind: b.dataset.toast })));
yasSpatialNav(document.body);
