import { test, expect, credentials } from '../fixtures';
import { COMPANY_NAV } from '../pages/sidebar.component';

test.describe('Dashboard (company account)', () => {
  test.skip(!credentials.present, 'needs TEST_USER_EMAIL / TEST_USER_PASSWORD');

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
