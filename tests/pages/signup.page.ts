import { type Locator, type Page } from '@playwright/test';

export type AccountType = 'Company' | 'Client';

/** Page Object for /signup. */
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
