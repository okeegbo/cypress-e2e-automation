# Setup Instructions

These instructions explain how to configure this Cypress project locally.

## Prerequisites

- Node.js (recommended 16.x or later)
- npm (bundled with Node.js)
- Internet access to reach `https://www.saucedemo.com`

## Install Dependencies

From the project root:

```bash
cd /Users/egbodennisokechukwu/Desktop/okechukwu-automate
npm install
```

This installs Cypress and any other project dependencies.

## Run Cypress

### Open Cypress in interactive mode

```bash
npm run cypress:open
```

### Run Cypress tests headlessly

```bash
npm run cypress:run
```

## Project Configuration

- `cypress.config.js` contains the main Cypress configuration
- `baseUrl` is set to `https://www.saucedemo.com`
- Specs are matched using `cypress/e2e/**/*.cy.{js,ts}`
- `cypress/support/e2e.js` is configured as the support file

## Useful Commands

- `npm install` — install dependencies
- `npm run cypress:open` — launch the Cypress test runner
- `npm run cypress:run` — run the full suite in headless mode

## Notes

- If tests fail due to network issues, verify the SauceDemo site is reachable.
- If you need to run a specific spec, use:

```bash
npx cypress run --spec "cypress/e2e/path/to/spec.cy.js"
```

- The repository includes page objects and URL constants to keep tests maintainable and reusable.

## GitHub Actions Email Configuration

To enable email reporting in GitHub Actions, add the following secrets to your repository:

### How to Add GitHub Secrets

1. Go to your GitHub repository settings
2. Select **Secrets and variables** > **Actions**
3. Click **New repository secret**
4. Add each secret below with its corresponding value

### Required Secrets

| Secret Name     | Value                             |
| --------------- | --------------------------------- |
| `SMTP_HOST`     | `smtppro.zoho.com`                |
| `SMTP_PORT`     | `465`                             |
| `SMTP_USERNAME` | `hr@kechsoft.com`                 |
| `SMTP_PASSWORD` | (provide your SMTP password here) |
| `EMAIL_FROM`    | `QA Automation <hr@kechsoft.com>` |

**Security Note:** GitHub automatically encrypts all secrets. The `SMTP_PASSWORD` is never exposed in logs or displayed anywhere—it's only available to the workflow at runtime. The workflow file is safe to commit to a public repository because secrets are referenced as `${{ secrets.SMTP_PASSWORD }}` and not hardcoded.

The workflow file is located at `.github/workflows/cypress-ci.yml`.
