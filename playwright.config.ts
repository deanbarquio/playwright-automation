import { defineConfig, devices } from '@playwright/test';
import { config } from 'dotenv';
import { AUTH_FILE } from './tests/constants';

config({ path: '.env.test', quiet: true });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  // Locally the HTML report opens in the browser when the run ends; CI never opens it.
  reporter: [['list'], ['html', { open: process.env.CI ? 'never' : 'always' }]],
  expect: { timeout: 10_000 },
  use: {
    baseURL: process.env.BASE_URL || 'https://constrack-web-ui.vercel.app',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    launchOptions: { slowMo: Number(process.env.SLOW_MO) || 0 },
  },
  projects: [
    { name: 'setup', testMatch: /auth\.setup\.ts/ },
    {
      name: 'public',
      testDir: './tests/public',
      use: { ...devices['Desktop Chrome'] },
    },
    // App tests live in one serial file (app-flow.spec.ts) so logout always runs last.
    {
      name: 'app',
      testDir: './tests/app',
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
  ],
});
