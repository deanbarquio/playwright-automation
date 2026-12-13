# playwright-automation

End-to-end tests for the Constrack web app (<https://constrack-web-ui.vercel.app>), written with Playwright and TypeScript.

## Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env.test   # then fill in a Company account
```

`.env.test` is git-ignored. Without credentials the `public` tests still run and the logged-in tests are skipped.

## Running

| Command | What it does |
| --- | --- |
| `npm test` | Everything, headless |
| `npm run test:public` | Logged-out pages only (no credentials needed) |
| `npm run test:app` | Logged-in tests (setup → dashboard → navigation → logout) |
| `npm run test:headed` | Visible browser, one worker, so you can watch each step. Add `SLOW_MO=500` (in `.env.test` or the shell) to slow it down |
| `npm run test:ui` | Playwright UI mode |
| `npm run test:debug` | Playwright Inspector |
| `npm run codegen` | Record locators against the login page |
| `npm run report` | Open the last HTML report |
| `npm run typecheck` | `tsc --noEmit` |

Locally, the HTML report opens in your browser when a run ends (press `Ctrl+C` to stop the report server). In CI it never opens.

Set `BASE_URL` to point the suite at another deployment.

## Projects

| Project | Runs | Auth |
| --- | --- | --- |
| `setup` | `tests/auth.setup.ts`: logs in once, saves `playwright/.auth/user.json` | — |
| `public` | `tests/public/**` | logged out |
| `app` | `tests/app/app-flow.spec.ts` | saved session |

`app-flow.spec.ts` runs in serial mode, top to bottom: dashboard, then sidebar navigation, then logout. Logout runs last because it may revoke the shared session server-side. In serial mode, a failing test skips every test after it.

## Coverage

- **Login**: form renders, masked password, remember me toggle, empty and malformed submit, unknown account error, links to forgot password and signup
- **Signup**: form renders, only Company/Client account types, Company shows company name field, Client does not, empty submit, mismatched passwords, link back to login
- **Forgot password**: form renders, empty submit, back to login
- **Route guard**: `/dashboard`, `/projects`, `/users`, `/salary`, `/billing` redirect to `/login` when logged out
- **Dashboard**: company sidebar and KPI cards
- **Navigation**: each sidebar link routes correctly, first project opens `/project/:id`
- **Logout**: returns to `/login` and blocks protected pages

Signup form tests use the `blockWrites` fixture, which aborts every non-GET request, so they can never create a real account.

## Layout

```
tests/
├── auth.setup.ts
├── constants.ts
├── fixtures/index.ts        # extended test with page objects, blockWrites, credentials
├── pages/                   # page objects
├── public/                  # logged-out specs
└── app/                     # logged-in specs
```

See [docs/how-tests-work.md](docs/how-tests-work.md) for how pages, fixtures and specs work together.

## CI

`.github/workflows/playwright.yml` runs the suite on push and pull request. Add `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` as repository secrets to enable the logged-in tests.
