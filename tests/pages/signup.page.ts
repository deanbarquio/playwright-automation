import { type Locator, type Page } from '@playwright/test';

export type AccountType = 'Company' | 'Client';

/**
 * 📘 GUIDE – page object for a form with DROPDOWNS and HIDDEN FIELDS
 *
 * TRICKS USED IN THIS FILE
 *   - Two fields share the same placeholder: pick one with .first() / .nth(1).
 *   - companyNameInput only appears after choosing "Company". A Locator can
 *     point at something not on screen yet; Playwright looks for it only when used.
 *   - "Sign Up" is part of another button's name too, so { exact: true }.
 *   - accountOption(type) is a method that RETURNS a Locator, for elements that
 *     depend on a value (one method instead of one field per option).
 *   - AccountType limits the value to 'Company' | 'Client', so a typo is a
 *     TypeScript error instead of a failing test.
 *
 * SAFETY
 *   Tests that fill this form and click Sign Up must use the `blockWrites`
 *   fixture, or they would create real accounts (see signup.spec.ts).
 */
export class SignupPage {
  readonly emailInput: Locator;
  readonly accountTypeButton: Locator;
  readonly companyNameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly signUpButton: Locator;
  readonly googleButton: Locator;
  readonly loginLink: Locator;

  constructor(readonly page: Page) {
    this.emailInput = page.getByPlaceholder('you@company.com');
    this.accountTypeButton = page.getByRole('button', { name: 'Account Type' });
    this.companyNameInput = page.getByPlaceholder('Rosales Builds');
    this.passwordInput = page.getByPlaceholder('••••••••').first();
    this.confirmPasswordInput = page.getByPlaceholder('••••••••').nth(1);
    this.signUpButton = page.getByRole('button', { name: 'Sign Up', exact: true });
    this.googleButton = page.getByRole('button', { name: 'Sign up with Google' });
    this.loginLink = page.getByRole('link', { name: 'Login' });
  }

  async goto() {
    await this.page.goto('/signup');
  }

  accountOption(type: AccountType): Locator {
    return this.page.getByRole('option', { name: new RegExp(`^${type}`) });
  }

  async chooseAccountType(type: AccountType) {
    await this.accountTypeButton.click();
    await this.accountOption(type).click();
  }
}
