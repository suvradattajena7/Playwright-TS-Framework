# 🎭 Playwright Automation Framework

This project is a robust and scalable end-to-end (E2E) and API testing framework built with **Playwright** using **TypeScript**. It is designed with **modularity**, **reusability**, and **maintainability** in mind by following the **Page Object Model (POM)** pattern for UI automation, while also supporting API testing, fixtures, reporting, and session-based state management.

---

## 📁 Folder Structure

```ts
project-root/
├── fixtures/         // Test data, mocks, and reusable test fixtures
│   └── auth.fixture.ts
├── node_modules/     // Installed dependencies (auto-generated)
├── pages/            // Page Object Model (POM) files for UI abstraction
│   └── LoginPage.ts
├── reports/          // Test execution reports (Allure, HTML, etc.)
├── screenshots/      // Screenshots captured during test failures
├── storage/          // Browser state files for session management (e.g., storageState.json)
├── tests/            // All test specs (UI, API, smoke, regression, etc.)
│   ├── api/          // API test cases
│   │   └── users.spec.ts
│   ├── network/      // Network-level test cases
│   │   └── intercept.spec.ts
│   ├── ui/           // UI test cases
│   │   └── login.spec.ts
│   └── visual/       // Visual regression tests
│       └── snapshot.spec.ts
├── utils/            // Utility/helper functions
│   └── helpers.ts
├── .gitignore        // Git ignore rules
├── .gitlab-ci.yml    // GitLab CI/CD configuration
├── package.json      // Project metadata, scripts, and dependencies
├── package-lock.json // Dependency lock file
├── playwright.config.ts // Main Playwright config file
└── README.md         // Project documentation

🧩 Example File Stubs
1. Page Object (pages/LoginPage.ts)
import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://your-app.com/login');
  }

  async login(username: string, password: string) {
    await this.page.fill('#username', username);
    await this.page.fill('#password', password);
    await this.page.click('button[type="submit"]');
  }
}

2. UI Test (tests/ui/login.spec.ts)
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('should login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('admin', 'password123');

  await expect(page).toHaveURL(/.*dashboard/);
});

3. API Test (tests/api/users.spec.ts)
import { test, expect } from '@playwright/test';

test('should fetch users list', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');
  expect(response.ok()).toBeTruthy();

  const users = await response.json();
  expect(users.length).toBeGreaterThan(0);
});
4. Network Test (tests/network/intercept.spec.ts)
import { test, expect } from '@playwright/test';

test('should mock API response', async ({ page }) => {
  await page.route('**/api/data', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Mocked response' }),
    });
  });

  await page.goto('https://your-app.com');
  await expect(page.locator('#api-message')).toHaveText('Mocked response');
});
5. Visual Test (tests/visual/snapshot.spec.ts)
import { test, expect } from '@playwright/test';

test('homepage visual snapshot', async ({ page }) => {
  await page.goto('https://your-app.com');
  expect(await page.screenshot()).toMatchSnapshot('homepage.png');
});
6. Utility Function (utils/helpers.ts)
export function getRandomEmail(): string {
  const random = Math.floor(Math.random() * 10000);
  return `user${random}@example.com`;
}
7. Fixture Example (fixtures/auth.fixture.ts)
Fixtures let you share setup/teardown logic across tests.
For example, an authenticated session fixture:
import { test as base, Page } from '@playwright/test';

// Extend the base test with a "authenticatedPage" fixture
type AuthFixtures = {
  authenticatedPage: Page;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // Perform login steps once
    await page.goto('https://your-app.com/login');
    await page.fill('#username', 'admin');
    await page.fill('#password', 'password123');
    await page.click('button[type="submit"]');

    // Reuse the authenticated page in all tests
    await use(page);

    await context.close();
  },
});

export { expect } from '@playwright/test';

Then use it in your test:
// tests/ui/dashboard.spec.ts
import { test, expect } from '../../fixtures/auth.fixture';

test('should load dashboard for logged in user', async ({ authenticatedPage }) => {
  await authenticatedPage.goto('https://your-app.com/dashboard');
  await expect(authenticatedPage.locator('h1')).toHaveText('Dashboard');
});


🧪 How to Run Tests
1. Install Dependencies
npm install

2. Run Tests
| Command                                   | Description                                    |
| ----------------------------------------- | ---------------------------------------------- |
| `npx playwright test`                     | Run all tests in headless mode                 |
| `npx playwright test --headed`            | Run all tests in headed mode (with browser UI) |
| `npx playwright test --debug`             | Run with Playwright Inspector for debugging    |
| `npx playwright test tests/login.spec.ts` | Run a specific test file                       |
| `npx playwright test --project=chromium`  | Run tests in Chromium only                     |

📊 Test Reporting
HTML Report (Default)
npx playwright show-report

Allure Report

1.Install Allure CLI:
npm install -g allure-commandline --save-dev

2.Run tests with Allure reporter:
npx playwright test --reporter=line,allure-playwright

3.Serve the report:
allure serve

🔐 Session Management with Storage State

To avoid logging in before each test, use a pre-authenticated session.
Save the Session
import { test } from '@playwright/test';

test('save storage state', async ({ page }) => {
  await page.goto('https://your-app.com/login');
  await page.fill('#username', 'admin');
  await page.fill('#password', 'password123');
  await page.click('button[type="submit"]');
  await page.context().storageState({ path: 'storage/state.json' });
});

Reuse the Session

import { test } from '@playwright/test';

test.use({ storageState: 'storage/state.json' });

test('should be logged in', async ({ page }) => {
  await page.goto('https://your-app.com/dashboard');
});

📜 Scripts in package.json
"scripts": {
  "test": "npx playwright test",
  "test:headed": "npx playwright test --headed",
  "test:debug": "npx playwright test --debug",
  "report": "allure serve reports/allure-results"
}

📦 Tech Stack
| Category       | Tool/Approach                            |
| -------------- | ---------------------------------------- |
| Framework      | [Playwright](https://playwright.dev)     |
| Language       | TypeScript                               |
| Design Pattern | Page Object Model (POM)                  |
| Reporting      | Allure Reports, Playwright HTML Reporter |
| CI/CD          | GitLab CI                                |


✅ Best Practices Followed

✅ Page Object Model (POM) for scalable UI test design

✅ API testing integrated into the same test suite

✅ Reusable fixtures for test data and mocking

✅ Session handling using storage state

✅ Cross-browser testing support

✅ Clean, readable folder structure

✅ Integrated HTML & Allure reporting

<details> <summary><strong>📘 Playwright Test Commands</strong> (click to expand)</summary>
| Purpose                            | Command Syntax                             | Example                                              |
| ---------------------------------- | ------------------------------------------ | ---------------------------------------------------- |
| Run all tests                      | `npx playwright test`                      | `npx playwright test`                                |
| Run a specific test file           | `npx playwright test <filename>`           | `npx playwright test tests/login.spec.ts`            |
| Run a test by name pattern         | `npx playwright test -g "name"`            | `npx playwright test -g "should login successfully"` |
| Run test by line number            | `npx playwright test <filename>:<line>`    | `npx playwright test tests/login.spec.ts:15`         |
| Run tests in a directory           | `npx playwright test <dir>/`               | `npx playwright test tests/api/`                     |
| Run tests with a tag               | `npx playwright test --grep "@tag"`        | `npx playwright test --grep "@smoke"`                |
| Exclude tests with a tag           | `npx playwright test --grep-invert "@tag"` | `npx playwright test --grep-invert "@wip"`           |
| Run tests sequentially             | `npx playwright test --workers=1`          | `npx playwright test --workers=1`                    |
| Run using a specific project       | `npx playwright test --project=chromium`   | `npx playwright test --project=chromium`             |
| Run tests with a specific reporter | `npx playwright test --reporter=html`      | `npx playwright test --reporter=html`                |
| Run in headed mode                 | `npx playwright test --headed`             | `npx playwright test --headed`                       |
| Run in debug mode                  | `npx playwright test --debug`              | `npx playwright test --debug`                        |
| Use environment variables          | `ENV_VAR=value npx playwright test`        | `BASE_URL=https://dev.site.com npx playwright test`  |


🙋‍♂️ Author

Suvradatta Jena

🛡️ License

This project is licensed under the Roche License.
