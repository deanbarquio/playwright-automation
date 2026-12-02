import { type Locator, type Page } from '@playwright/test';

/** Sidebar shown to a logged-in Company account. */
export class Sidebar {
  constructor(readonly page: Page) {}

  link(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  get logout(): Locator {
    return this.page.getByRole('link', { name: 'Log out' });
  }
}

/** Sidebar label to route, for a Company account. */
export const COMPANY_NAV: ReadonlyArray<{ label: string; path: RegExp }> = [
  { label: 'My Employees', path: /\/users$/ },
  { label: 'My Projects', path: /\/projects$/ },
  { label: 'Salary', path: /\/salary$/ },
  { label: 'Payment Information', path: /\/billing$/ },
];
