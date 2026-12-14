import { defineConfig } from '@playwright/test';
import { env } from './OrangeHrm/config/env.js';

export default defineConfig({
  testDir: './OrangeHrm/tests',
  testMatch: ['**/*.spec.ts', '**/*.test.ts', '**/*Test.ts'],
  fullyParallel: false,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: env.baseUrl,
    headless: env.headless,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
  },
});