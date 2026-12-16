import { defineConfig } from '@playwright/test';
import { resolve } from 'node:path';
import { builds, host } from './server.cjs';

const build = process.env.FP_BUILD ?? 'build-B';
if (!Object.hasOwn(builds, build)) throw new Error(`Unknown FP_BUILD: ${build}`);

const attemptDir = resolve(process.env.FP_ATTEMPT_DIR ?? resolve(__dirname, 'test-results', 'manual'));
const baseURL = `http://${host}:${builds[build]}`;

export default defineConfig({
  testDir: __dirname,
  testMatch: 'notes.spec.ts',
  retries: 0,
  workers: 1,
  timeout: 20_000,
  globalTimeout: 55_000,
  globalSetup: './fixture-setup.ts',
  expect: { timeout: 4_000 },
  outputDir: resolve(attemptDir, 'artifacts'),
  preserveOutput: 'always',
  reporter: [['list'], ['json', { outputFile: resolve(attemptDir, 'playwright.json') }]],
  use: {
    browserName: 'chromium',
    headless: true,
    baseURL,
    storageState: { cookies: [], origins: [] },
  },
});
