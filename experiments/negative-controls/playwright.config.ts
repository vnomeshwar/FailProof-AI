import { defineConfig } from '@playwright/test';
import { resolve } from 'node:path';

const attemptDir = process.env.FP005_ATTEMPT_DIR;
if (!attemptDir) throw new Error('Run this test through run-comparison.cjs.');

export default defineConfig({
  testDir: __dirname,
  testMatch: 'notes.spec.ts',
  retries: 0,
  workers: 1,
  timeout: 20_000,
  globalTimeout: 55_000,
  expect: { timeout: 3_000 },
  outputDir: resolve(attemptDir, 'artifacts'),
  reporter: [['list'], ['json', { outputFile: resolve(attemptDir, 'playwright.json') }]],
  use: {
    browserName: 'chromium',
    headless: true,
    storageState: { cookies: [], origins: [] },
  },
});
