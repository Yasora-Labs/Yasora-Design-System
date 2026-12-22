// CI test tooling only; manual review happens in a regular browser.
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e', timeout: 30000, fullyParallel: true, reporter: [['list']],
  use: { baseURL: 'http://127.0.0.1:8793', colorScheme: 'dark', reducedMotion: 'reduce' },
  // 0.02: Linux runner font rasterisation differs slightly from the Docker-generated baselines.
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.02, animations: 'disabled' } },
  snapshotPathTemplate: '{testDir}/__snapshots__/{platform}/{arg}{ext}',
  webServer: { command: 'PORT=8793 node scripts/serve.mjs', url: 'http://127.0.0.1:8793/', reuseExistingServer: false },
});
