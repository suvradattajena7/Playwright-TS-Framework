// @ts-check
import { defineConfig, devices } from '@playwright/test';
import path from 'path';
import { fileURLToPath } from 'url';

// ES module equivalent for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // Global settings
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: process.env.CI ? 1 : undefined,

  // Directories for reports and artifacts
  outputDir: './reports/test-results/',
  snapshotDir: './screenshots',

  /* Combined reporters */
  reporter: [
    ['html', { outputFolder: './reports/playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: './reports/allure-results' }],
    ['line'],
  ],

  /* Shared settings */
  use: {
    trace: 'on',
    ignoreHTTPSErrors: true,
  },

  /* Projects */
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        headless: true,    //headless: false,//local  true,✅ works in CI/CD
        screenshot: 'on',
        video: 'retain-on-failure',
        permissions: ['geolocation'],
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        headless: true,
        screenshot: 'off',
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
  ],
});
