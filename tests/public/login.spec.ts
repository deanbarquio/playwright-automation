import { test, expect } from '../fixtures';

/**
 * 📘 GUIDE – a fuller spec: forms, validation and slow responses
 *
 * Same pattern as forgot-password.spec.ts, with more kinds of checks.
 *
 * CHECKS USED IN THIS FILE
 *   toBeVisible()  toBeEnabled()  toBeChecked()  toHaveText()  toHaveAttribute()  toHaveURL()
 *   Add `.not` to flip any of them: expect(x).not.toBeChecked()
 *
 * TECHNIQUES USED IN THIS FILE
 *   - Reusing a page object method (loginPage.login) instead of repeating steps.
 *   - Reading browser form validation with `evaluate` (malformed email test).
 *   - Unique test data with Date.now(), so runs never clash.
 *   - Longer timeouts for a slow server: test.setTimeout() for the whole test,
 *     { timeout } on one `expect`. Never use page.waitForTimeout() (fixed sleeps):
 *     `expect` already waits and retries until the check passes.
 */

test.describe('Login page', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('renders all form controls', async ({ loginPage }) => {
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.rememberMe).not.toBeChecked();
    await expect(loginPage.loginButton).toBeEnabled();
    await expect(loginPage.loginButton).toHaveText(/^login$/i);
    await expect(loginPage.googleButton).toBeVisible();
  });

  test('password field masks input', async ({ loginPage }) => {
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.emailInput).toHaveAttribute('type', 'email');
  });

  test('remember me can be toggled', async ({ loginPage }) => {
    await loginPage.rememberMe.check();
    await expect(loginPage.rememberMe).toBeChecked();
    await loginPage.rememberMe.uncheck();
    await expect(loginPage.rememberMe).not.toBeChecked();
  });

  test('empty submit stays on /login', async ({ page, loginPage }) => {
    await loginPage.loginButton.click();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('malformed email is rejected by validation', async ({ page, loginPage }) => {
    await loginPage.login('not-an-email', 'whatever123');
    await expect(page).toHaveURL(/\/login$/);
    const valid = await loginPage.emailInput.evaluate((el: HTMLInputElement) => el.validity.valid);
    expect(valid).toBe(false);
  });

  test('unknown account shows an error', async ({ page, loginPage }) => {
    test.setTimeout(75_000);
    await loginPage.login(`no-such-user-${Date.now()}@example.com`, 'wrong-password-123');
    await expect(loginPage.loginButton).toHaveText(/^login$/i, { timeout: 60_000 });
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByText(/invalid|incorrect|wrong|error|not found/i).first()).toBeVisible();
  });

  test('forgot password link opens /forgot-password', async ({ page, loginPage }) => {
    await loginPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/\/forgot-password$/);
  });

  test('create account link opens /signup', async ({ page, loginPage }) => {
    await loginPage.signupLink.click();
    await expect(page).toHaveURL(/\/signup$/);
  });
});
