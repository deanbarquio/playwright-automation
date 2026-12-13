import { test, expect, credentials } from '../fixtures';
import { COMPANY_NAV } from '../pages/sidebar.component';

// Runs top to bottom in one worker. Logout is last because it may revoke the shared session.
// In serial mode, a failing test skips every test after it.
test.describe('Company app flow', () => {
  test.describe.configure({ mode: 'serial' });
  test.skip(!credentials.present, 'needs TEST_USER_EMAIL / TEST_USER_PASSWORD');

  test.describe('Dashboard', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/dashboard');
    });

    test('stays on /dashboard when logged in', async ({ page }) => {
      await expect(page).toHaveURL(/\/dashboard$/);
    });

    test('shows company sidebar links', async ({ sidebar }) => {
      await expect(sidebar.link('Dashboard')).toBeVisible();
      for (const { label } of COMPANY_NAV) {
        await expect(sidebar.link(label)).toBeVisible();
      }
      await expect(sidebar.logout).toBeVisible();
    });

    test('shows KPI cards', async ({ page }) => {
      for (const kpi of ['Active projects', 'Open tasks', 'Committed cost']) {
        await expect(page.getByText(kpi).first()).toBeVisible();
      }
    });
  });

  test.describe('Sidebar navigation', () => {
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

  test.describe('Logout', () => {
    test('log out returns to /login and blocks protected pages', async ({ page, sidebar }) => {
      await page.goto('/dashboard');
      await sidebar.logout.click();
      await expect(page).toHaveURL(/\/login$/);

      await page.goto('/dashboard');
      await expect(page).toHaveURL(/\/login$/);
    });
  });
});
