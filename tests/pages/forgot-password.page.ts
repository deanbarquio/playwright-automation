import { type Locator, type Page } from '@playwright/test';

/** Page Object for /forgot-password. */
export class ForgotPasswordPage {
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly sendButton: Locator;
  readonly backToLoginLink: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByText('Forgot password', { exact: true });
    this.emailInput = page.getByPlaceholder('you@company.com');
    this.sendButton = page.getByRole('button', { name: 'Send reset link' });
    this.backToLoginLink = page.getByRole('link', { name: 'Back to login' });
  }

  async goto() {
    await this.page.goto('/forgot-password');
  }
}
