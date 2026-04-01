# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\login.spec.ts >> Login Page Tests >> Valid login
- Location: tests\login.spec.ts:17:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#username')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - heading "Too Many Requests" [level=1] [ref=e2]
  - paragraph [ref=e3]: The user has sent too many requests in a given amount of time.
```

# Test source

```ts
  1  | import { Page, Locator } from '@playwright/test';
  2  | import { testConfig } from '../Config/testConfig';
  3  | 
  4  | export class LoginPage {
  5  |   readonly page: Page;
  6  |   readonly usernameField: Locator;
  7  |   readonly passwordField: Locator;
  8  |   readonly submitButton: Locator;
  9  |   readonly successMessage: Locator;
  10 |   readonly errorMessage: Locator;
  11 |   readonly logoutButton: Locator;
  12 | 
  13 |   constructor(page: Page) {
  14 |     this.page = page;
  15 |     this.usernameField = page.locator('#username');
  16 |     this.passwordField = page.locator('#password');
  17 |     this.submitButton = page.locator('#submit');
  18 |     this.successMessage = page.locator('.post-title');
  19 |     this.errorMessage = page.locator('#error');
  20 |     this.logoutButton = page.locator('text=Log out');
  21 |   }
  22 | 
  23 |   async goto() {
  24 |     await this.page.goto(testConfig.baseURL);
  25 |   }
  26 | 
  27 |   async login(username: string, password: string) {
> 28 |     await this.usernameField.fill(username);
     |                              ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  29 |     await this.passwordField.fill(password);
  30 |     await this.submitButton.click();
  31 |   }
  32 | }
  33 | 
```