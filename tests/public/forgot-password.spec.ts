import { test, expect } from '../fixtures';

test.describe('Forgot password page', () => {
  test.beforeEach(async ({ forgotPasswordPage }) => {
    await forgotPasswordPage.goto();
  });

  test('renders email field and send button', async ({ forgotPasswordPage }) => {
    await expect(forgotPasswordPage.heading).toBeVisible();
    await expect(forgotPasswordPage.emailInput).toBeVisible();
    await expect(forgotPasswordPage.sendButton).toBeVisible();
  });

  test('empty submit stays on /forgot-password', async ({ page, forgotPasswordPage }) => {
    await forgotPasswordPage.sendButton.click();
    await expect(page).toHaveURL(/\/forgot-password$/);
  });

  test('back to login link returns to /login', async ({ page, forgotPasswordPage }) => {
    await forgotPasswordPage.backToLoginLink.click();
    await expect(page).toHaveURL(/\/login$/);
  });
});
