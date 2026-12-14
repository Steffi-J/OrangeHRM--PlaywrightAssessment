import type { Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async expectDashboardVisible(): Promise<void> {
    await this.expectHeadingVisible('Dashboard');
  }
}