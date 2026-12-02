import { test, expect } from '../fixtures';

test.describe('Signup page', () => {
  test.beforeEach(async ({ signupPage }) => {
    await signupPage.goto();
  });

  test('renders all form controls', async ({ signupPage }) => {
    await expect(signupPage.googleButton).toBeVisible();
    await expect(signupPage.emailInput).toBeVisible();
    await expect(signupPage.accountTypeButton).toBeVisible();
    await expect(signupPage.passwordInput).toBeVisible();
    await expect(signupPage.confirmPasswordInput).toBeVisible();
    await expect(signupPage.signUpButton).toBeVisible();
  });

  test('offers only Company and Client account types', async ({ page, signupPage }) => {
    await signupPage.accountTypeButton.click();
    await expect(page.getByRole('option')).toHaveCount(2);
    await expect(signupPage.accountOption('Company')).toBeVisible();
    await expect(signupPage.accountOption('Client')).toBeVisible();
  });

  test('Company account asks for a company name', async ({ signupPage }) => {
    await expect(signupPage.companyNameInput).toBeHidden();
    await signupPage.chooseAccountType('Company');
    await expect(signupPage.accountTypeButton).toContainText('Company');
    await expect(signupPage.companyNameInput).toBeVisible();
  });

  test('Client account does not ask for a company name', async ({ signupPage }) => {
    await signupPage.chooseAccountType('Client');
    await expect(signupPage.accountTypeButton).toContainText('Client');
    await expect(signupPage.companyNameInput).toBeHidden();
  });

  test('empty submit stays on /signup', async ({ page, signupPage }) => {
    await signupPage.signUpButton.click();
    await expect(page).toHaveURL(/\/signup$/);
  });

  test('mismatched passwords do not sign up', async ({ page, signupPage, blockWrites }) => {
    void blockWrites;
    await signupPage.emailInput.fill(`pw-probe-${Date.now()}@example.com`);
    await signupPage.chooseAccountType('Client');
    await signupPage.passwordInput.fill('Abcdef123!');
    await signupPage.confirmPasswordInput.fill('Different999!');
    await signupPage.signUpButton.click();
    await expect(page).toHaveURL(/\/signup$/);
  });

  test('login link returns to /login', async ({ page, signupPage }) => {
    await signupPage.loginLink.click();
    await expect(page).toHaveURL(/\/login$/);
  });
});
