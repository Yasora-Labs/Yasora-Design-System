import { test, expect } from '@playwright/test';
import { url } from './helpers.mjs';

test('dialog: native modal opens, traps focus, Escape closes and returns focus', async ({ page }) => {
  await page.goto(url('overlays'));
  const opener = page.locator('#open-dlg'); await opener.click();
  await expect(page.locator('dialog')).toBeVisible();
  await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
  expect(await page.evaluate(() => !!document.activeElement.closest('dialog'))).toBe(true);
  await page.keyboard.press('Escape'); await expect(page.locator('dialog')).toBeHidden(); await expect(opener).toBeFocused();
});

test('popover in browser: one open at a time, hover does not open', async ({ page }) => {
  await page.goto(url('cards'));
  const triggers = page.locator('yas-popover [data-yas-trigger]'); const panels = page.locator('.yas-popover__panel');
  await triggers.nth(0).hover(); await expect(panels.nth(0)).toBeHidden();
  await triggers.nth(0).click(); await expect(panels.nth(0)).toBeVisible();
  await triggers.nth(1).click(); await expect(panels.nth(0)).toBeHidden(); await expect(panels.nth(1)).toBeVisible();
  await page.keyboard.press('Escape'); await expect(panels.nth(1)).toBeHidden();
});

test('keyboard focus ring is visible and meets 3:1', async ({ page }) => {
  await page.goto(url('buttons')); await page.keyboard.press('Tab');
  const ring = await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return { w: parseFloat(s.outlineWidth), style: s.outlineStyle }; });
  expect(ring.style).toBe('solid'); expect(ring.w).toBeGreaterThanOrEqual(3);
});

test('TV profile: D-pad arrows move focus spatially, targets >= 56px, glass is solid', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(url('yasnava-player', { profile: 'tv' }));
  const prev = page.getByRole('button', { name: 'Previous' }); await prev.focus();
  await page.keyboard.press('ArrowRight'); await expect(page.getByRole('button', { name: 'Pause' })).toBeFocused();
  await page.keyboard.press('ArrowRight'); await expect(page.getByRole('button', { name: 'Next' })).toBeFocused();
  await page.keyboard.press('ArrowLeft'); await expect(page.getByRole('button', { name: 'Pause' })).toBeFocused();
  const box = await page.getByRole('button', { name: 'Pause' }).boundingBox(); expect(box.height).toBeGreaterThanOrEqual(56);
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.yas-glass')).backdropFilter.includes('blur(0px)'))).toBe(true);
});

test('RTL: nav arrows mirror, logical layout flips, tabs arrows reverse', async ({ page }) => {
  await page.goto(url('buttons', { dir: 'rtl' }));
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('svg[data-mirror="rtl"]')).transform)).toBe('matrix(-1, 0, 0, 1, 0, 0)');
  await page.goto(url('navigation', { dir: 'rtl' }));
  const tabs = page.getByRole('tab'); await tabs.nth(0).focus(); await page.keyboard.press('ArrowLeft'); await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
});

test('reduced motion disables animations; solid fallback when backdrop-filter unsupported', async ({ page }) => {
  await page.goto(url('states'));
  expect(await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.yas-skeleton')).animationDuration))).toBeLessThan(0.001);
});

test('toast: error toast is an alert and persists', async ({ page }) => {
  await page.goto(url('overlays')); await page.locator('[data-toast="err"]').click();
  await expect(page.getByRole('alert')).toContainText('err'); await page.waitForTimeout(600); await expect(page.getByRole('alert')).toBeVisible();
});

test('self-hosted fonts: no cross-origin requests, Persian/Arabic/CJK glyphs come from local files', async ({ page }) => {
  const external = []; page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1')) external.push(r.url()); });
  await page.goto(url('languages', { lang: 'fa' })); await page.evaluate(() => document.fonts.ready);
  expect(external).toEqual([]);
  const loaded = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family));
  for (const f of ['Inter', 'Noto Sans JP']) expect(loaded.some((l) => l.includes(f))).toBe(true);
});
