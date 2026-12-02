import { test, expect, credentials } from '../fixtures';

test.describe('Logout', () => {
  test.skip(!credentials.present, 'needs TEST_USER_EMAIL / TEST_USER_PASSWORD');

  test('log out returns to /login and blocks protected pages', async ({ page, sidebar }) => {
    await page.goto('/dashboard');
    await sidebar.logout.click();
    await expect(page).toHaveURL(/\/login$/);

    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login$/);
  });
});
