# OrangeHRM--PlaywrightAssessment
Playwright Assessment
# OrangeHRM Playwright Automation Framework

## 1. Project Overview

This project contains test automation framework for the OrangeHRM application using Playwright with TypeScript.

The framework follows the Page Object Model (POM) design pattern to maintain reusable, scalable and maintainable automation scripts.

## 2. Tech Stack

- Playwright
- TypeScript
- Node.js
- npm
- JSON test data
- dotenv
- Playwright HTML Reporter

## 4. Prerequisites

Install the following:

- Node.js
- npm
- Visual Studio Code
- Git

## 5. Installation

Clone the repository:

```bash
git clone <your-github-repository-url>
```

Navigate to the project folder:

```bash
cd OrangeHRM
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## 6. Environment Configuration

Create a `.env` file in the root directory.

## 7. Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/auth.spec.ts

## 8. Test Reports

The framework uses Playwright HTML Reporter.

Generate and view the HTML report:

```bash
npx playwright show-report
```

## 10. GitHub Repository

Source code, README documentation and relevant test execution reports and artifacts are maintained in this repository.
