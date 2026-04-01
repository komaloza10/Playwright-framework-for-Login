# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\login.spec.ts >> Login Page Tests >> Login form is visible on page load
- Location: tests\login.spec.ts:8:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('#username')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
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
  1   | import { test, expect } from '@playwright/test';
  2   | import { LoginPage } from '../pages/LoginPage';
  3   | import { testConfig } from '../Config/testConfig';
  4   | 
  5   | test.describe('Login Page Tests', () => {
  6   |  
  7   |   //Positive
  8   |   test('Login form is visible on page load', async ({ page }) => {
  9   |     const loginPage = new LoginPage(page);
  10  |     await loginPage.goto();
> 11  |     await expect(loginPage.usernameField).toBeVisible();
      |                                           ^ Error: expect(locator).toBeVisible() failed
  12  |     await expect(loginPage.passwordField).toBeVisible();
  13  |     await expect(loginPage.submitButton).toBeVisible();
  14  |   });
  15  | 
  16  |   //Positive
  17  |   test('Valid login', async ({ page }) => {
  18  |     const loginPage = new LoginPage(page);
  19  |     await loginPage.goto();
  20  |     await loginPage.login(testConfig.validUsername, testConfig.validPassword);
  21  |     await expect(loginPage.successMessage).toHaveText('Logged In Successfully');
  22  |   });
  23  | 
  24  |   //Posiitve
  25  |   test('Success message appears after login', async ({ page }) => {
  26  |     const loginPage = new LoginPage(page);
  27  |     await loginPage.goto();
  28  |     await loginPage.login(testConfig.validUsername, testConfig.validPassword);
  29  |     await expect(loginPage.successMessage).toContainText('Logged In Successfully');
  30  |   });
  31  | 
  32  |   //Positive
  33  |   test('Redirect after login', async ({ page }) => {
  34  |     const loginPage = new LoginPage(page);
  35  |     await loginPage.goto();
  36  |     await loginPage.login(testConfig.validUsername, testConfig.validPassword);
  37  |     await expect(page).toHaveURL(/.*logged-in-successfully/);
  38  |   });
  39  | 
  40  |   //Positive
  41  |   test('Logout works after login', async ({ page }) => {
  42  |     const loginPage = new LoginPage(page);
  43  |     await loginPage.goto();
  44  |     await loginPage.login(testConfig.validUsername, testConfig.validPassword);
  45  |     await loginPage.logoutButton.click();
  46  |     await expect(page).toHaveURL(testConfig.baseURL);
  47  |   });
  48  | 
  49  | 
  50  |   //Negative
  51  |   test('Case-insensitive username', async ({ page }) => {
  52  |     const loginPage = new LoginPage(page);
  53  |     await loginPage.goto();
  54  |     await loginPage.login('Student', testConfig.validPassword);
  55  |     await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  56  |   });
  57  | 
  58  |   //Negative
  59  |   test('Login with trimmed spaces', async ({ page }) => {
  60  |     const loginPage = new LoginPage(page);
  61  |     await loginPage.goto();
  62  |     await loginPage.login('  student  ', '  Password123  ');
  63  |     await expect(loginPage.successMessage).toHaveText('Logged In Successfully');
  64  |   });
  65  | 
  66  |   //Negative
  67  |   test('Invalid username + valid password', async ({ page }) => {
  68  |     const loginPage = new LoginPage(page);
  69  |     await loginPage.goto();
  70  |     await loginPage.login('wrongUser', testConfig.validPassword);
  71  |     await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  72  |   });
  73  | 
  74  |   //Negative
  75  |   test('Valid username + invalid password', async ({ page }) => {
  76  |     const loginPage = new LoginPage(page);
  77  |     await loginPage.goto();
  78  |     await loginPage.login(testConfig.validUsername, 'wrongPass');
  79  |     await expect(loginPage.errorMessage).toHaveText('Your password is invalid!');
  80  |   });
  81  | 
  82  |   //Negative
  83  |   test('Empty username field', async ({ page }) => {
  84  |     const loginPage = new LoginPage(page);
  85  |     await loginPage.goto();
  86  |     await loginPage.login('', testConfig.validPassword);
  87  |     await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  88  |   });
  89  | 
  90  |   //Negative
  91  |   test('Empty password field', async ({ page }) => {
  92  |     const loginPage = new LoginPage(page);
  93  |     await loginPage.goto();
  94  |     await loginPage.login(testConfig.validUsername, '');
  95  |     await expect(loginPage.errorMessage).toHaveText('Your password is invalid!');
  96  |   });
  97  | 
  98  |   //Negative
  99  |   test('Both fields empty', async ({ page }) => {
  100 |     const loginPage = new LoginPage(page);
  101 |     await loginPage.goto();
  102 |     await loginPage.login('', '');
  103 |     await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  104 |   });
  105 | 
  106 | });
  107 | 
```