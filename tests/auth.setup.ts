import { test as setup, expect, credentials } from './fixtures';
import { AUTH_FILE } from './constants';

setup('authenticate as company account', async ({ page, loginPage }) => {
  setup.skip(!credentials.present, 'TEST_USER_EMAIL / TEST_USER_PASSWORD not set in .env.test');
  setup.setTimeout(60_000);

  await loginPage.goto();
  await loginPage.login(credentials.email, credentials.password, { remember: true });
  await page.waitForURL((url) => !url.pathname.endsWith('/login'), { timeout: 30_000 });
  await expect(page).toHaveURL(/\/dashboard$/);

  await page.context().storageState({ path: AUTH_FILE });
});
