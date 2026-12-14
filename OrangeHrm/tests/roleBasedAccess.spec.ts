import { expect, test } from '@playwright/test';
import { env } from '../config/env.js';
import { LoginPage } from '../pages/LoginPage.js';

test('Role based validation', async ({ page }) => {
  if (!env.essPassword) {
    throw new Error('Set ESS_PASSWORD in the local environment to run this role access test.');
  }

  const loginPage = new LoginPage(page);
  const adminLink = page.getByRole('link', { name: 'Admin', exact: true });
  const pimLink = page.getByRole('link', { name: 'PIM', exact: true });

  await loginPage.goto();
  await loginPage.login(env.adminUsername, env.adminPassword);
  await loginPage.expectLoginSuccessful();
  await expect(adminLink).toBeVisible();
  await expect(pimLink).toBeVisible();
  await adminLink.click();
  await expect(page).toHaveURL(/\/admin\/viewSystemUsers/);

  await loginPage.logout();
  await loginPage.expectLoggedOut();
  await loginPage.login(env.essUsername, env.essPassword);
  await loginPage.expectLoginSuccessful();
  await expect(adminLink).toHaveCount(0);
  await expect(pimLink).toHaveCount(0);
});