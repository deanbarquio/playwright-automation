import { defineConfig, devices } from '@playwright/test';
import { config } from 'dotenv';
import { AUTH_FILE } from './tests/constants';

// 📘 GUIDE – playwright.config.ts
//
// WHAT THIS FILE IS
//   Settings for the whole test run: which app to test, which browsers,
//   timeouts, reports, and "projects" (groups of tests with their own settings).
//
// WHAT TO CHANGE FOR YOUR OWN APP
//   - baseURL: your app's address (or set BASE_URL in .env.test)
//   - projects: one per group of tests that needs different settings
//     (logged out / logged in / another browser). Keep `setup` if you log in.
//   - the AUTH_FILE import if you rename or move constants.ts
//   Everything else is a sensible default you can keep.
//
// Full reference: https://playwright.dev/docs/test-configuration

// Loads TEST_USER_EMAIL, TEST_USER_PASSWORD, etc. from .env.test into process.env.
config({ path: '.env.test', quiet: true });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true, // run tests at the same time in several browsers ("workers")
  forbidOnly: !!process.env.CI, // fail in CI if someone left a `test.only` in the code
  retries: process.env.CI ? 1 : 0, // retry a failed test once in CI, never locally
  workers: process.env.CI ? 2 : undefined,
  // Locally the HTML report opens in the browser when the run ends; CI never opens it.
  reporter: [['list'], ['html', { open: process.env.CI ? 'never' : 'always' }]],
  expect: { timeout: 10_000 }, // how long `expect(...)` keeps retrying before it fails
  use: {
    // page.goto('/login') becomes page.goto(baseURL + '/login')
    baseURL: process.env.BASE_URL || 'https://your-test-app-url.com',
    trace: 'on-first-retry', // record a step-by-step trace when a test is retried
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    launchOptions: { slowMo: Number(process.env.SLOW_MO) || 0 },
  },

  // A "project" is a group of tests with its own settings.
  projects: [
    // 1. Logs in once and saves the session (tests/auth.setup.ts).
    { name: 'setup', testMatch: /auth\.setup\.ts/ },

    // 2. Logged-out tests. No account needed.
    {
      name: 'public',
      testDir: './tests/public',
      use: { ...devices['Desktop Chrome'] },
    },

    // 3. Logged-in tests. Runs after `setup` and starts with its saved session.
    // App tests live in one serial file (app-flow.spec.ts) so logout always runs last.
    {
      name: 'app',
      testDir: './tests/app',
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
  ],
});
