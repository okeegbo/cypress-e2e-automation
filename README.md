# Okechukwu Automate

This repository contains a Cypress-based QA automation project for the SauceDemo demo app (`https://www.saucedemo.com`). It uses a page object model, fixtures, and modular end-to-end tests to validate login, product selection, cart behavior, checkout flow, and order completion.

## Key Features

- Cypress E2E tests for SauceDemo
- Page object model in `cypress/support/pages`
- Shared fixture data in `cypress/fixtures/constants`
- Centralized URL paths in `cypress/fixtures/constants/urls.js`
- Tests organized by feature area under `cypress/e2e`
- Headless and interactive Cypress scripts defined in `package.json`

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Open Cypress UI:

```bash
npm run cypress:open
```

3. Run tests headlessly:

```bash
npm run cypress:run
```

## Project Structure

- `cypress/e2e/`
  - `cart/` — cart operations tests
  - `checkout/` — checkout page and review flow
  - `flows/` — end-to-end purchase scenarios
  - `products/` — inventory and add-to-cart tests
- `cypress/support/pages/` — page object definitions for SauceDemo pages
- `cypress/fixtures/constants/` — reusable test data and URL constants
- `.claude/` — QA agent skill scaffolding (not required for test execution)

## Notes

- `cypress.config.js` is configured with `baseUrl: "https://www.saucedemo.com"`
- The test suite is currently validated against SauceDemo with Cypress 15.9.0
- Video recording and screenshots on failure are disabled by default

## Continuous Integration

This repository includes a GitHub Actions workflow at `.github/workflows/cypress-ci.yml`.

The workflow runs:

- every Monday at 9:00 AM UTC
- every Friday at 9:00 AM UTC
- on every `push`
- on every `pull_request`

A brief test report is sent to `hr@kechsoft.com` after each workflow run.
