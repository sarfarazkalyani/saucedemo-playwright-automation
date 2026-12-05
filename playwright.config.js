// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'https://www.saucedemo.com/',
    testIdAttribute: "data-test",
    headless: !!process.env.CI,
    trace: 'on-first-retry',
    screenshot: 'off',
    video: 'off',

  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } },],
});