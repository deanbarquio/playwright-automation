import { test, expect, credentials } from '../fixtures';
import { COMPANY_NAV } from '../pages/sidebar.component';

test.describe('Sidebar navigation', () => {
  test.skip(!credentials.present, 'needs TEST_USER_EMAIL / TEST_USER_PASSWORD');

  for (const { label, path } of COMPANY_NAV) {
    test(`${label} opens ${path.source.replace(/\\|\$/g, '')}`, async ({ page, sidebar }) => {
      await page.goto('/dashboard');
      await sidebar.link(label).click();
      await expect(page).toHaveURL(path);
    });
  }

  test('Dashboard link returns to /dashboard', async ({ page, sidebar }) => {
    await page.goto('/projects');
    await sidebar.link('Dashboard').click();
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('first listed project opens its project page', async ({ page }) => {
    await page.goto('/projects');
    const projectLink = page.locator('a[href^="/project/"]').first();
    test.skip((await projectLink.count()) === 0, 'account has no projects');
    await projectLink.click();
    await expect(page).toHaveURL(/\/project\/[^/]+$/);
  });
});
