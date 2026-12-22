// Yasora Jasmine Glass behaviours as light-DOM custom elements (styled by components.css). Framework-agnostic, no dependencies.
// Public API v0.1: <yas-popover> <yas-tabs> <yas-menu> <yas-dialog> <yas-tooltip> + yasToast() + yasSpatialNav().
const define = (name, cls) => { if (!customElements.get(name)) customElements.define(name, cls); };
let uid = 0;
const id = (p) => `${p}-${++uid}`;

/** Click-only popover, exactly one open at a time. Never opens on hover. Children: [slot=trigger] button, .yas-popover__panel. */
class YasPopover extends HTMLElement {
  static open = null;
  connectedCallback() {
    this.classList.add('yas-popover');
    this.trigger = this.querySelector('[data-yas-trigger]');
    this.panel = this.querySelector('.yas-popover__panel');
    if (!this.trigger || !this.panel) return;
    this.panel.hidden = true;
    this.panel.id ||= id('yas-pop');
    this.trigger.setAttribute('aria-haspopup', 'dialog');
    this.trigger.setAttribute('aria-controls', this.panel.id);
    this.trigger.setAttribute('aria-expanded', 'false');
    this.trigger.addEventListener('click', (e) => { e.stopPropagation(); this.toggle(); });
    this.panel.addEventListener('click', (e) => e.stopPropagation());
    this.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !this.panel.hidden) { this.close(); this.trigger.focus(); } });
  }
  toggle() { this.panel.hidden ? this.show() : this.close(); }
  show() {
    if (YasPopover.open && YasPopover.open !== this) YasPopover.open.close();
    this.panel.hidden = false; this.trigger.setAttribute('aria-expanded', 'true'); YasPopover.open = this;
    this.dispatchEvent(new CustomEvent('yas-open', { bubbles: true }));
  }
  close() {
    this.panel.hidden = true; this.trigger.setAttribute('aria-expanded', 'false');
    if (YasPopover.open === this) YasPopover.open = null;
    this.dispatchEvent(new CustomEvent('yas-close', { bubbles: true }));
  }
}
document.addEventListener('click', () => YasPopover.open?.close());
define('yas-popover', YasPopover);

/** Tabs per WAI-ARIA APG: arrows (RTL-aware), Home/End, roving tabindex. Markup: [role=tablist] > [role=tab] + [role=tabpanel]. */
class YasTabs extends HTMLElement {
  connectedCallback() {
    this.classList.add('yas-tabs');
    this.tabs = [...this.querySelectorAll('[role="tab"]')];
    this.panels = [...this.querySelectorAll('[role="tabpanel"]')];
    this.tabs.forEach((t, i) => {
      t.id ||= id('yas-tab'); this.panels[i].id ||= id('yas-panel');
      t.setAttribute('aria-controls', this.panels[i].id); this.panels[i].setAttribute('aria-labelledby', t.id);
      t.addEventListener('click', () => this.select(i));
      t.addEventListener('keydown', (e) => this.key(e, i));
    });
    this.select(Math.max(0, this.tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')), false);
  }
  key(e, i) {
    const rtl = getComputedStyle(this).direction === 'rtl';
    const next = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    let j = next !== undefined ? (i + next + this.tabs.length) % this.tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? this.tabs.length - 1 : null;
    if (j === null) return;
    e.preventDefault(); this.select(j); this.tabs[j].focus();
  }
  select(i, emit = true) {
    this.tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; this.panels[k].hidden = k !== i; });
    if (emit) this.dispatchEvent(new CustomEvent('yas-change', { detail: { index: i }, bubbles: true }));
  }
}
define('yas-tabs', YasTabs);

/** Menu button: <yas-menu><button data-yas-trigger/><ul class="yas-menu" role="menu" hidden>…</ul></yas-menu>. Arrows move, Esc closes, focus returns. */
class YasMenu extends HTMLElement {
  connectedCallback() {
    this.style.position = 'relative'; this.style.display = 'inline-block';
    this.trigger = this.querySelector('[data-yas-trigger]'); this.list = this.querySelector('[role="menu"]');
    if (!this.trigger || !this.list) return;
    this.list.hidden = true; this.list.style.position = 'absolute'; this.list.style.insetInlineStart = '0'; this.list.style.zIndex = 'var(--yas-z-popover)';
    this.trigger.setAttribute('aria-haspopup', 'menu'); this.trigger.setAttribute('aria-expanded', 'false');
    this.items = [...this.list.querySelectorAll('[role="menuitem"]')]; this.items.forEach((m) => { m.tabIndex = -1; });
    this.trigger.addEventListener('click', (e) => { e.stopPropagation(); this.list.hidden ? this.show() : this.close(); });
    this.trigger.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); this.show(); } });
    this.list.addEventListener('keydown', (e) => this.key(e));
    this.items.forEach((m) => m.addEventListener('click', () => { if (m.getAttribute('aria-disabled') !== 'true') { this.dispatchEvent(new CustomEvent('yas-select', { detail: m.dataset.value ?? m.textContent.trim(), bubbles: true })); this.close(); this.trigger.focus(); } }));
    document.addEventListener('click', () => this.list.hidden || this.close());
  }
  enabled() { return this.items.filter((m) => m.getAttribute('aria-disabled') !== 'true'); }
  show() { this.list.hidden = false; this.trigger.setAttribute('aria-expanded', 'true'); this.enabled()[0]?.focus(); }
  close() { this.list.hidden = true; this.trigger.setAttribute('aria-expanded', 'false'); }
  key(e) {
    const it = this.enabled(); const i = it.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') it[(i + 1) % it.length].focus();
    else if (e.key === 'ArrowUp') it[(i - 1 + it.length) % it.length].focus();
    else if (e.key === 'Home') it[0].focus(); else if (e.key === 'End') it.at(-1).focus();
    else if (e.key === 'Escape') { this.close(); this.trigger.focus(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.activeElement.click(); } else return;
    e.preventDefault();
  }
}
define('yas-menu', YasMenu);

/** Modal dialog on native <dialog> (focus trap, Esc, inert background come from the platform). Methods: open(), close(). */
class YasDialog extends HTMLElement {
  connectedCallback() {
    this.dlg = this.querySelector('dialog'); if (!this.dlg) return;
    this.dlg.classList.add('yas-dialog');
    this.dlg.addEventListener('click', (e) => { if (e.target === this.dlg) this.close(); });
    this.dlg.addEventListener('close', () => this.returnFocus?.focus());
    this.dlg.querySelectorAll('[data-yas-close]').forEach((b) => b.addEventListener('click', () => this.close()));
  }
  open() { this.returnFocus = document.activeElement; this.dlg.showModal(); }
  close() { this.dlg.close(); }
}
define('yas-dialog', YasDialog);

/** Tooltip: shows on keyboard focus and hover of its child control; Esc dismisses; describes the control via aria-describedby. */
class YasTooltip extends HTMLElement {
  connectedCallback() {
    this.classList.add('yas-tooltip-wrap');
    const ctl = this.firstElementChild; const text = this.getAttribute('text'); if (!ctl || !text) return;
    this.tip = Object.assign(document.createElement('span'), { className: 'yas-tooltip', role: 'tooltip', textContent: text, id: id('yas-tip'), hidden: true });
    this.append(this.tip); ctl.setAttribute('aria-describedby', this.tip.id);
    const on = () => { this.tip.hidden = false; }; const off = () => { this.tip.hidden = true; };
    ['mouseenter', 'focusin'].forEach((ev) => this.addEventListener(ev, on)); ['mouseleave', 'focusout'].forEach((ev) => this.addEventListener(ev, off));
    this.addEventListener('keydown', (e) => e.key === 'Escape' && off());
  }
}
define('yas-tooltip', YasTooltip);

/** Toasts: polite live region. yasToast({ text, kind: 'info'|'ok'|'warn'|'err', timeout }). Errors use role=alert and do not auto-dismiss unless timeout is set. */
export function yasToast({ text, kind = 'info', timeout = kind === 'err' ? 0 : 5000 }) {
  let region = document.querySelector('.yas-toasts');
  if (!region) { region = Object.assign(document.createElement('div'), { className: 'yas-toasts' }); region.setAttribute('aria-live', 'polite'); document.body.append(region); }
  const t = Object.assign(document.createElement('div'), { className: 'yas-toast', role: kind === 'err' ? 'alert' : 'status' });
  t.dataset.kind = kind; t.append(Object.assign(document.createElement('span'), { textContent: text }));
  const x = Object.assign(document.createElement('button'), { className: 'yas-btn yas-btn--ghost yas-btn--icon', type: 'button', textContent: '×' });
  x.setAttribute('aria-label', 'Dismiss'); x.addEventListener('click', () => t.remove()); t.append(x); region.append(t);
  if (timeout) setTimeout(() => t.remove(), timeout);
  return t;
}

/** TV D-pad spatial navigation. Arrow keys move focus to the nearest [data-yas-focus] / focusable in that direction inside root; Enter activates (native). */
export function yasSpatialNav(root = document, sel = 'a[href],button:not(:disabled),[tabindex="0"],[data-yas-focus]') {
  const dirs = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  const handler = (e) => {
    const d = dirs[e.key]; const cur = document.activeElement; if (!d || !cur || !root.contains(cur)) return;
    const c = cur.getBoundingClientRect(); const cx = c.x + c.width / 2; const cy = c.y + c.height / 2;
    let best = null; let bestScore = Infinity;
    for (const el of root.querySelectorAll(sel)) {
      if (el === cur || el.offsetParent === null) continue;
      const r = el.getBoundingClientRect(); const dx = r.x + r.width / 2 - cx; const dy = r.y + r.height / 2 - cy;
      const along = dx * d[0] + dy * d[1]; if (along <= 0) continue;
      const across = Math.abs(dx * d[1]) + Math.abs(dy * d[0]);
      const score = along + across * 2; // penalise off-axis candidates
      if (score < bestScore) { bestScore = score; best = el; }
    }
    if (best) { e.preventDefault(); best.focus({ preventScroll: false }); best.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
  };
  root.addEventListener('keydown', handler);
  return () => root.removeEventListener('keydown', handler);
}
