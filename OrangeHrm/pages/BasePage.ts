import { expect, type Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async expectHeadingVisible(name: string): Promise<void> {
    await expect(
      this.page.getByRole('heading', {
        name,
        exact: true
      })
    ).toBeVisible();
  }

  async clickButton(name: string): Promise<void> {
    await this.page.getByRole('button', {
      name,
      exact: true
    }).click();
  }

  async clickLink(name: string): Promise<void> {
    await this.page.getByRole('link', {
      name,
      exact: true
    }).click();
  }
}