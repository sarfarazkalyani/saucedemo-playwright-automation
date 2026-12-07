# Sauce Demo Playwright Automation

[![Playwright Tests](https://github.com/sarfarazkalyani/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/sarfarazkalyani/saucedemo-playwright-automation/actions/workflows/playwright.yml)

End-to-end UI tests for the Sauce Demo storefront, written in JavaScript with Playwright. The default Chromium run covers **13 storefront scenarios** and one shared sign-in setup test.

## What the suite covers

| Area | Checks |
| --- | --- |
| Authentication | Successful sign-in, three rejected login inputs, saving browser state, guest context isolation, and logout |
| Inventory and cart | Price sorting in both directions, adding the Backpack, and removing it |
| Checkout | Subtotal, tax, final total, order confirmation, and required postal code validation |
| External navigation | The X footer link opens a new tab. One test mocks the destination and another checks the live URL. |

See [the test specification](spec.md) for steps and expected results.

## Run locally

Use Node.js LTS and npm. From the repository root, install the dependencies and Chromium:

```sh
npm ci
npx playwright install chromium
```

| Task | Command |
| --- | --- |
| Run the default suite | `npx playwright test` |
| Run with one worker | `npx playwright test --workers=1` |
| Run smoke tests | `npx playwright test --grep "@smoke"` |
| Run regression tests | `npx playwright test --grep "@regression"` |
| Skip the live external-link test | `npx playwright test --grep-invert "@external"` |
| Rerun failures from the most recent run | `npx playwright test --last-failed` |
| Open the HTML report | `npx playwright show-report` |

## How the tests are organized

- [Page objects](pages/) keep locators and common UI actions in one place. [Fixtures](tests/fixtures.js) give each test the page objects it requests.
- A [setup project](tests/setup.js) saves the signed-in browser state once for authenticated cases. The guest-context test opens a separate context with empty state and verifies that inventory requires sign-in.
- [Test data](test-data/) drives rejected-login cases and keeps checkout inputs and expected totals together.

## GitHub Actions and reports

[Open the interactive Playwright report](https://sarfarazkalyani.github.io/saucedemo-playwright-automation/)

The published report updates after a clean run on `main`.

The [Playwright Tests workflow](https://github.com/sarfarazkalyani/saucedemo-playwright-automation/actions/workflows/playwright.yml) runs on pushes and pull requests targeting `main` or `master`. It uses one worker in CI and reads `SAUCEDEMO_USERNAME` and `SAUCEDEMO_PASSWORD` from repository secrets.

Open a workflow run and download **playwright-report** from **Artifacts**. Extract it, then open it with `npx playwright show-report ./playwright-report`. The badge reflects the workflow status on `main`.
