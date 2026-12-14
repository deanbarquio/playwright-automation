import { test as setup, expect, credentials } from './fixtures';
import { AUTH_FILE } from './constants';

/**
 * 📘 GUIDE – tests/auth.setup.ts
 *
 * WHAT THIS FILE IS
 *   Logs in ONCE before the logged-in tests and saves the session (cookies +
 *   local storage) to AUTH_FILE. The `app` project in playwright.config.ts
 *   loads that file, so every test in tests/app/ starts already logged in.
 *   This is much faster than logging in through the form in every test.
 *
 * WHAT TO PUT HERE
 *   The steps a real user takes to log in to YOUR app:
 *     1. skip if there are no credentials (so the suite still runs without them)
 *     2. open the login page and log in (reuse your LoginPage object)
 *     3. wait until the app has left the login page
 *     4. check you landed where you expect (e.g. /dashboard)
 *     5. save the session with page.context().storageState({ path: AUTH_FILE })
 *
 * ADAPTING IT
 *   Change the URL check in step 4 to your app's home page after login.
 *   Need two roles (e.g. admin and user)? Add a second setup test that saves to
 *   a second file, and a second project in playwright.config.ts that uses it.
 *
 * Docs: https://playwright.dev/docs/auth
 */

setup('authenticate as company account', async ({ page, loginPage }) => {
  setup.skip(!credentials.present, 'TEST_USER_EMAIL / TEST_USER_PASSWORD not set in .env.test');
  setup.setTimeout(60_000);

  await loginPage.goto();
  await loginPage.login(credentials.email, credentials.password, { remember: true });
  await page.waitForURL((url) => !url.pathname.endsWith('/login'), { timeout: 30_000 });
  await expect(page).toHaveURL(/\/dashboard$/);

  await page.context().storageState({ path: AUTH_FILE });
});
