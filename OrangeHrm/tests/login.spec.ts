import { test } from '@playwright/test';
import { env } from '../config/env.js';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('Authentication', () => {
  test('logs in with valid administrator credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(env.adminUsername, env.adminPassword);
    await loginPage.expectLoginSuccessful();
  });

  test('logs out from the dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(env.adminUsername, env.adminPassword);
    await loginPage.expectLoginSuccessful();
    await loginPage.logout();
    await loginPage.expectLoggedOut();
  });

  test('shows an error for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(env.adminUsername, 'invalid-password');
    await loginPage.expectInvalidCredentials();
  });
});