import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testConfig } from '../Config/testConfig';

test.describe('Login Page Tests', () => {
 
  //Positive
  test('Login form is visible on page load', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();
  });

  //Positive
  test('Valid login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testConfig.validUsername, testConfig.validPassword);
    await expect(loginPage.successMessage).toHaveText('Logged In Successfully');
  });

  //Posiitve
  test('Success message appears after login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testConfig.validUsername, testConfig.validPassword);
    await expect(loginPage.successMessage).toContainText('Logged In Successfully');
  });

  //Positive
  test('Redirect after login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testConfig.validUsername, testConfig.validPassword);
    await expect(page).toHaveURL(/.*logged-in-successfully/);
  });

  //Positive
  test('Logout works after login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testConfig.validUsername, testConfig.validPassword);
    await loginPage.logoutButton.click();
    await expect(page).toHaveURL(testConfig.baseURL);
  });

  //Negative
  test('Invalid username + valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('wrongUser', testConfig.validPassword);
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  });

  //Negative
  test('Valid username + invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testConfig.validUsername, 'wrongPass');
    await expect(loginPage.errorMessage).toHaveText('Your password is invalid!');
  });

  //Negative
  test('Empty username field', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', testConfig.validPassword);
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  });

  //Negative
  test('Empty password field', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testConfig.validUsername, '');
    await expect(loginPage.errorMessage).toHaveText('Your password is invalid!');
  });

  //Negative
  test('Both fields empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toHaveText('Your username is invalid!');
  });

});
