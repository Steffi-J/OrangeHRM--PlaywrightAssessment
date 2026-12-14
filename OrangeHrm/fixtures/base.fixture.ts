import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { EmployeePage } from '../pages/EmployeePage.js';
import * as envModule from '../config/env.js';

const env = (envModule as typeof envModule & { env?: typeof envModule }).env ?? envModule;

type AppFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  employeePage: EmployeePage;

  adminLogin: void;
};

const test = base.extend<AppFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  employeePage: async ({ page }, use) => {
    await use(new EmployeePage(page));
  },
  adminLogin: [async ({ page }, use) => {
    const config = env;
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    await loginPage.goto();
    await loginPage.login(env.adminUsername, env.adminPassword);
    await dashboardPage.expectDashboardVisible();
    await use();
  }, { auto: false }]
});

export { test, expect };

