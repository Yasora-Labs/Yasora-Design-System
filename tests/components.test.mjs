import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

let yasToast; let doc;
before(async () => {
  const dom = new JSDOM('<!doctype html><body></body>', { pretendToBeVisual: true });
  for (const k of ['window', 'document', 'customElements', 'HTMLElement', 'CustomEvent', 'KeyboardEvent', 'MouseEvent', 'getComputedStyle', 'Node']) Object.defineProperty(globalThis, k, { value: dom.window[k] ?? dom.window, configurable: true, writable: true });
  globalThis.document = dom.window.document; doc = dom.window.document;
  ({ yasToast } = await import('../src/components/index.js'));
});
const mount = (html) => { doc.body.innerHTML = html; return doc.body; };
const click = (el) => el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
const key = (el, k) => el.dispatchEvent(new window.KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

const pop = (n) => `<yas-popover id="p${n}"><button data-yas-trigger>t${n}</button><div class="yas-popover__panel">panel ${n}</div></yas-popover>`;

test('popover: click-only, single-open, outside click and Escape close, aria wired', () => {
  mount(pop(1) + pop(2) + '<p id="out">x</p>');
  const [p1, p2] = [doc.getElementById('p1'), doc.getElementById('p2')];
  const t = (p) => p.querySelector('[data-yas-trigger]'); const panel = (p) => p.querySelector('.yas-popover__panel');
  assert.ok(panel(p1).hidden && panel(p2).hidden);
  p1.dispatchEvent(new window.MouseEvent('mouseover', { bubbles: true })); assert.ok(panel(p1).hidden, 'hover must not open');
  click(t(p1)); assert.equal(panel(p1).hidden, false); assert.equal(t(p1).getAttribute('aria-expanded'), 'true');
  click(t(p2)); assert.ok(panel(p1).hidden, 'first closes when second opens'); assert.equal(panel(p2).hidden, false);
  click(panel(p2)); assert.equal(panel(p2).hidden, false, 'click inside stays open');
  click(doc.getElementById('out')); assert.ok(panel(p2).hidden, 'outside click closes');
  click(t(p1)); key(p1, 'Escape'); assert.ok(panel(p1).hidden, 'Escape closes');
});

test('tabs: roving tabindex, arrows, Home/End', () => {
  mount('<yas-tabs><div role="tablist"><button role="tab">A</button><button role="tab">B</button><button role="tab">C</button></div><div role="tabpanel">a</div><div role="tabpanel">b</div><div role="tabpanel">c</div></yas-tabs>');
  const tabs = [...doc.querySelectorAll('[role=tab]')]; const panels = [...doc.querySelectorAll('[role=tabpanel]')];
  assert.equal(tabs[0].getAttribute('aria-selected'), 'true'); assert.equal(tabs[1].tabIndex, -1); assert.ok(panels[1].hidden);
  key(tabs[0], 'ArrowRight'); assert.equal(tabs[1].getAttribute('aria-selected'), 'true'); assert.equal(panels[1].hidden, false);
  key(tabs[1], 'End'); assert.equal(tabs[2].getAttribute('aria-selected'), 'true');
  key(tabs[2], 'ArrowRight'); assert.equal(tabs[0].getAttribute('aria-selected'), 'true', 'wraps');
  assert.equal(tabs[0].getAttribute('aria-controls'), panels[0].id);
});

test('menu: opens, skips disabled, selects, closes', () => {
  mount('<yas-menu><button data-yas-trigger>m</button><ul role="menu"><li role="menuitem" data-value="a">A</li><li role="menuitem" aria-disabled="true">B</li><li role="menuitem" data-value="c">C</li></ul></yas-menu>');
  const m = doc.querySelector('yas-menu'); const list = m.querySelector('[role=menu]'); let picked;
  m.addEventListener('yas-select', (e) => { picked = e.detail; });
  click(m.querySelector('button')); assert.equal(list.hidden, false); assert.equal(m.querySelector('button').getAttribute('aria-expanded'), 'true');
  const items = list.querySelectorAll('[role=menuitem]'); assert.equal(items[0].tabIndex, -1);
  key(list, 'Escape'); assert.ok(list.hidden);
  click(m.querySelector('button')); click(items[1]); assert.equal(picked, undefined, 'disabled ignored'); click(items[2]); assert.equal(picked, 'c'); assert.ok(list.hidden);
});

test('toast: status vs alert roles, error persists, dismiss works', () => {
  mount('');
  const ok = yasToast({ text: 'saved', kind: 'ok', timeout: 0 }); const err = yasToast({ text: 'boom', kind: 'err' });
  assert.equal(ok.getAttribute('role'), 'status'); assert.equal(err.getAttribute('role'), 'alert');
  assert.equal(doc.querySelector('.yas-toasts').getAttribute('aria-live'), 'polite');
  click(ok.querySelector('button')); assert.equal(doc.querySelectorAll('.yas-toast').length, 1);
});

test('tooltip: described-by link and show/hide', () => {
  mount('<yas-tooltip text="Hint"><button>b</button></yas-tooltip>');
  const w = doc.querySelector('yas-tooltip'); const tip = w.querySelector('[role=tooltip]');
  assert.equal(w.querySelector('button').getAttribute('aria-describedby'), tip.id); assert.ok(tip.hidden);
  w.dispatchEvent(new window.Event('focusin')); assert.equal(tip.hidden, false);
  key(w, 'Escape'); assert.ok(tip.hidden);
});
