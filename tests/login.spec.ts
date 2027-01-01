import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
test('LOGIN_001 - Login with valid credentials', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    process.env.TEST_EMAIL!,
    process.env.TEST_PASSWORD!
  );

  // Verify successful login
  await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');

  await expect(page.locator('[data-test="page-title"]'))
    .toHaveText('My account');

});

test('LOGIN_002 - Login with invalid password', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    process.env.TEST_EMAIL!,
    'WrongPassword123!'
  );

  await expect(page.locator('[data-test="login-error"]'))
    .toBeVisible();

  await expect(page.locator('[data-test="login-error"]'))
    .toHaveText('Invalid email or password');

});

test('LOGIN_003 - Login with invalid email', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    'nonexistent@example.com',
    process.env.TEST_PASSWORD!
  );

  await expect(page.locator('[data-test="login-error"]'))
    .toBeVisible();

  await expect(page.locator('[data-test="login-error"]'))
    .toHaveText('Invalid email or password');

});

test('LOGIN_004 - Login with empty credentials', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login('', '');

  await expect(page.locator('[data-test="email-error"]'))
    .toBeVisible();

  await expect(page.locator('[data-test="email-error"]'))
    .toHaveText('Email is required');

  await expect(page.locator('[data-test="password-error"]'))
    .toBeVisible();

  await expect(page.locator('[data-test="password-error"]'))
    .toHaveText('Password is required');

});

test('LOGIN_005 - Logout successfully', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    process.env.TEST_EMAIL!,
    process.env.TEST_PASSWORD!
  );

  // Verify successful login
  await expect(page).toHaveURL(
    'https://practicesoftwaretesting.com/account'
  );

  await expect(page.locator('[data-test="page-title"]'))
    .toHaveText('My account');

  // Perform logout
  await loginPage.logout();

  // Verify successful logout
  await expect(page).toHaveURL(
    'https://practicesoftwaretesting.com/auth/login'
  );

  await expect(page.locator('[data-test="nav-sign-in"]'))
    .toBeVisible();

  await expect(page.locator('[data-test="page-title"]'))
    .not.toBeVisible();

});