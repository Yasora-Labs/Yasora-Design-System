import { test, expect } from '@playwright/test';
import { VIEWPORTS, url } from './helpers.mjs';

// Visual regression matrix: theme x direction x viewport (phone/tablet/desktop/TV) for representative sections.
const SECTIONS = ['buttons', 'cards', 'glass', 'yasnava-browse', 'yasguard'];
for (const [vp, [width, height]] of Object.entries(VIEWPORTS)) for (const theme of ['dark', 'light']) for (const dir of ['ltr', 'rtl']) for (const s of SECTIONS) {
  test(`visual ${s} ${theme} ${dir} ${vp}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(url(s, { theme, dir, profile: vp === 'tv' ? 'tv' : 'web' }));
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${s}-${theme}-${dir}-${vp}.png`, { fullPage: false });
  });
}
