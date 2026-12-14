# Playwright project guide

This repository is a **reference outline** for a Playwright + TypeScript end-to-end (E2E)
test project. It is a complete example test suite for a web app, with guide comments in
every file explaining what the file is for and what to put in it.

Use it to see how a Playwright project is organised, then follow the same structure in your own.

Every file in `tests/`, plus `playwright.config.ts` and `.env.example`, starts with a
**📘 GUIDE** comment covering:

- **WHAT THIS FILE IS**: its job in the project
- **WHAT TO PUT HERE**: what belongs in a file like it
- **TECHNIQUES / TRICKS USED**: the Playwright features it shows

Start with [docs/how-tests-work.md](docs/how-tests-work.md). It explains the three kinds of
files (pages, fixtures, specs) in plain words.

## Setup

You need [Node.js](https://nodejs.org) 20 or newer and [Git](https://git-scm.com).
[VS Code](https://code.visualstudio.com) with the **Playwright Test for VSCode** extension is
recommended: it runs tests from the editor and helps you pick locators.

```bash
npm install
npx playwright install chromium
cp .env.example .env.test        # macOS / Linux / Git Bash
copy .env.example .env.test      # Windows Command Prompt
```

In `.env.test`, set `BASE_URL` to the address of the app you are testing. Tests open pages
relative to it (`page.goto('/login')` opens `BASE_URL/login`).

Also add a test account there. Without one, the logged-in tests are skipped and the
logged-out tests still run.

## Running

| Command | What it does |
| --- | --- |
| `npm test` | Everything, headless (no browser window) |
| `npm run test:public` | Logged-out tests only (no account needed) |
| `npm run test:app` | Logged-in tests (setup, then app-flow) |
| `npx playwright test login` | Only files whose name contains `login` |
| `npm run test:headed` | Visible browser, one test at a time. Add `SLOW_MO=500` to `.env.test` to slow it down |
| `npm run test:ui` | UI mode: run, watch and step back through each action. **Best for learning** |
| `npm run test:debug` | Step through a test line by line in the Playwright Inspector |
| `npm run codegen -- <url>` | Opens `<url>`; click around and Playwright writes the locators for you |
| `npm run report` | Open the last HTML report |
| `npm run typecheck` | Check for TypeScript errors without running tests |

After a run, the HTML report opens in your browser. Press `Ctrl+C` in the terminal to close it.

## Project structure

```
.
├── playwright.config.ts           settings for the whole run
├── .env.example                   template for your private .env.test
├── docs/how-tests-work.md         how pages, fixtures and specs fit together
├── .github/workflows/             runs the tests on GitHub on every push
└── tests/
    ├── constants.ts               values shared by several files
    ├── auth.setup.ts              logs in once, saves the session
    ├── fixtures/index.ts          hands page objects and helpers to tests
    ├── pages/                     page objects: WHERE things are
    ├── public/                    specs that run logged OUT
    └── app/                       specs that run logged IN
```

| File / folder | What it is | What to put in it |
| --- | --- | --- |
| `playwright.config.ts` | Run settings | `baseURL`, browsers, timeouts, reporters, projects |
| `.env.example` | Settings template (committed) | Every setting name, with fake values |
| `.env.test` | Your settings (git-ignored) | Real test account, optional `BASE_URL` |
| `tests/constants.ts` | Shared values | File paths, shared test data. No locators, no passwords |
| `tests/auth.setup.ts` | Login, once | Steps to log in, then save the session to a file |
| `tests/fixtures/index.ts` | The helper | One fixture per page object, shared helpers like `blockWrites` |
| `tests/pages/*.page.ts` | Page objects | Locators for one page, `goto()`, repeated actions. No `expect` |
| `tests/pages/*.component.ts` | Component objects | Same, for parts shared by many pages (sidebar, header). No `goto()` |
| `tests/public/*.spec.ts` | Logged-out specs | Tests for pages anyone can see |
| `tests/app/*.spec.ts` | Logged-in specs | Tests that start with the saved session |

### Suggested reading order

The files go from simple to advanced. Read them in this order:

1. [docs/how-tests-work.md](docs/how-tests-work.md): the big picture
2. [tests/pages/forgot-password.page.ts](tests/pages/forgot-password.page.ts): simplest page object
3. [tests/public/forgot-password.spec.ts](tests/public/forgot-password.spec.ts): simplest spec
4. [tests/fixtures/index.ts](tests/fixtures/index.ts): how specs get their page objects
5. [tests/pages/login.page.ts](tests/pages/login.page.ts) and [tests/public/login.spec.ts](tests/public/login.spec.ts): action methods, validation, slow responses
6. [tests/pages/signup.page.ts](tests/pages/signup.page.ts) and [tests/public/signup.spec.ts](tests/public/signup.spec.ts): dropdowns, hidden fields, `blockWrites`
7. [tests/public/route-guard.spec.ts](tests/public/route-guard.spec.ts): generating tests from a list
8. [tests/auth.setup.ts](tests/auth.setup.ts) and [playwright.config.ts](playwright.config.ts): logging in once, projects
9. [tests/pages/sidebar.component.ts](tests/pages/sidebar.component.ts) and [tests/app/app-flow.spec.ts](tests/app/app-flow.spec.ts): logged-in tests, serial mode

## Building your own project from this outline

1. **Set up**: same folder structure, `npm init playwright@latest` or copy `package.json`,
   `tsconfig.json` and `playwright.config.ts`. Set `baseURL` to your app.
2. **Pick one page** of your app. Make `tests/pages/<page>.page.ts` with its locators and a `goto()`.
3. **Register it** in `tests/fixtures/index.ts` (3 lines, see the comment at the top of that file).
4. **Write its spec** in `tests/public/<page>.spec.ts`: it renders, bad input is rejected,
   links go where they should.
5. **Run it and watch it**: `npm run test:ui`.
6. **Make it fail on purpose**: change an expected value, see it go red, put it back.
   A test that cannot fail is not testing anything.
7. **Repeat** for the next page.
8. **Logged-in pages?** Adapt `tests/auth.setup.ts` and the `setup` / `app` projects in
   `playwright.config.ts`, then put those specs in `tests/app/`.
9. **Run on GitHub**: copy `.github/workflows/playwright.yml` and add your test account as
   repository secrets.

## Good habits

1. **Locators live in page objects**, not in specs. Specs use names like `loginPage.emailInput`.
   A one-off locator used in a single test is fine.
2. **No `expect` in page objects.** Page objects find and do; specs check.
3. **Prefer user-facing locators**: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`.
   Use CSS (`page.locator(...)`) only when nothing else works.
4. **Never use `page.waitForTimeout()`** (fixed sleeps). `expect(...)` already waits and retries.
5. **Every test is independent.** It passes when run alone and in any order.
   (`app-flow.spec.ts` is serial on purpose; its guide comment explains why.)
6. **Do not create or change real data.** Tests that submit forms use `blockWrites`.
7. **Never commit passwords.** They go in `.env.test`, which is git-ignored.
8. **Test names say what should happen**: `'empty submit stays on /login'`, not `'test 1'`.

## What this suite covers

- **Login**: form renders, masked password, remember me toggle, empty and malformed submit, unknown account error, links to forgot password and signup
- **Signup**: form renders, only Company/Client account types, Company shows company name field, Client does not, empty submit, mismatched passwords, link back to login
- **Forgot password**: form renders, empty submit, back to login
- **Route guard**: `/dashboard`, `/projects`, `/users`, `/salary`, `/billing` redirect to `/login` when logged out
- **Dashboard**: company sidebar and KPI cards
- **Navigation**: each sidebar link routes correctly, first project opens `/project/:id`
- **Logout**: returns to `/login` and blocks protected pages

## Projects (in `playwright.config.ts`)

| Project | Runs | Auth |
| --- | --- | --- |
| `setup` | `tests/auth.setup.ts`: logs in once, saves `playwright/.auth/user.json` | none |
| `public` | `tests/public/**` | logged out |
| `app` | `tests/app/app-flow.spec.ts` | saved session |

## CI

`.github/workflows/playwright.yml` runs the suite on GitHub on every push and pull request,
and uploads the HTML report. In **Settings → Secrets and variables → Actions**, add:

- `BASE_URL` as a repository **variable** (the app under test)
- `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` as repository **secrets**, to run the logged-in tests there too

## Troubleshooting

| Problem | Try |
| --- | --- |
| `strict mode violation: ... resolved to 2 elements` | The locator matches more than one thing. Add `{ exact: true }`, or use `.first()` / `.nth(i)`. |
| `Timeout ... waiting for ...` | The locator finds nothing. Check the real text/label with `npm run codegen` or UI mode's "Pick locator". |
| All app tests skipped | `.env.test` is missing or empty, or the setup login failed. Run `npm run test:app` and read the setup error. |
| `Cannot find module` | Run `npm install`. Check the import path. |

Docs: <https://playwright.dev/docs/intro> · Locators: <https://playwright.dev/docs/locators> ·
Assertions: <https://playwright.dev/docs/test-assertions> · Page objects: <https://playwright.dev/docs/pom>
