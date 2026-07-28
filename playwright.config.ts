import { defineConfig, devices } from '@playwright/test';

/**
 * Kept deliberately simple for teaching purposes.
 * Docs: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI, // fails the build if someone leaves a .only() in committed code
  retries: process.env.CI ? 1 : 0, // one retry in CI to smooth over transient flakiness, none locally
  workers: process.env.CI ? 2 : undefined,

  // HTML report is the "artifact" the pipeline will save so anyone can see what happened,
  // without needing to read raw logs.
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],

  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
