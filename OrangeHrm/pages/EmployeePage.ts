import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class EmployeePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/pim/addEmployee');
  }

  async gotoEmployeeList(): Promise<void> {
    await this.page.goto('/web/index.php/pim/viewEmployeeList');
  }

  async searchEmployeeByName(employeeName: string): Promise<void> {
    await this.page.getByPlaceholder('Type for hints...').first().fill(employeeName);
  }

  async searchEmployeeById(employeeId: string): Promise<void> {
    await this.page.locator('input.oxd-input').nth(1).fill(employeeId);
  }

  async clickSearch(): Promise<void> {
    await this.page.getByRole('button', { name: 'Search', exact: true }).click();
  }

  async editFirstEmployee(): Promise<void> {
    await this.page.locator('.oxd-table-card').first().getByRole('button').click();
  }

  async editEmployee(employeeName: string): Promise<void> {
    await this.searchEmployeeByName(employeeName);
    await this.clickSearch();
    await this.page
      .locator('.oxd-table-card')
      .filter({ hasText: employeeName })
      .first()
      .getByRole('button')
      .click();
  }

  async editEmployeeById(employeeId: string): Promise<void> {
    await this.searchEmployeeById(employeeId);
    await this.clickSearch();
    await this.page
      .locator('.oxd-table-card')
      .filter({ hasText: employeeId })
      .first()
      .getByRole('button')
      .first()
      .click();
  }

  async deleteEmployee(employeeName: string): Promise<void> {
    await this.searchEmployeeByName(employeeName);
    await this.clickSearch();

    const employeeRow = this.page
      .locator('.oxd-table-card')
      .filter({ hasText: employeeName })
      .first();
    await employeeRow.getByRole('button').nth(1).click();
    await this.page.getByRole('button', { name: 'Yes, Delete', exact: true }).click();
    await this.expectSuccessMessage('Successfully Deleted');
  }

  async deleteEmployeeById(employeeId: string): Promise<void> {
    await this.searchEmployeeById(employeeId);
    await this.clickSearch();

    const employeeRow = this.page
      .locator('.oxd-table-card')
      .filter({ hasText: employeeId })
      .first();
    await employeeRow.getByRole('button').nth(1).click();
    await this.page.getByRole('button', { name: 'Yes, Delete', exact: true }).click();
    await this.expectSuccessMessage('Successfully Deleted');
  }

  async editEmployeeName(firstName: string, middleName: string, lastName: string): Promise<void> {
    await this.fillFirstName(firstName);
    await this.fillMiddleName(middleName);
    await this.fillLastName(lastName);
  }

  async saveEmployeeEdit(): Promise<void> {
    await this.page.getByRole('button', { name: 'Save', exact: true }).first().click();
  }

  async clickAddEmployee(): Promise<void> {
    await this.page.getByRole('button', { name: 'Add', exact: true }).click();
  }

  async fillFirstName(firstName: string): Promise<void> {
    await this.page.locator('input[name="firstName"]').fill(firstName);
  }

  async fillMiddleName(middleName: string): Promise<void> {
    await this.page.locator('input[name="middleName"]').fill(middleName);
  }

  async fillLastName(lastName: string): Promise<void> {
    await this.page.locator('input[name="lastName"]').fill(lastName);
  }

  async fillEmployeeId(employeeId: string): Promise<void> {
    await this.page.locator('input[name="employeeId"]').fill(employeeId);
  }

  async fillEmployeeDetails(
    firstName: string,
    middleName: string,
    lastName: string,
    employeeId?: string
  ): Promise<void> {
    await this.fillFirstName(firstName);
    await this.fillMiddleName(middleName);
    await this.fillLastName(lastName);

    if (employeeId !== undefined) {
      await this.fillEmployeeId(employeeId);
    }
  }

  async save(): Promise<void> {
    await this.page.getByRole('button', { name: 'Save', exact: true }).click();
  }

  async clickSave(): Promise<void> {
    await this.save();
  }

  async expectEmployeeAdded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);
  }

  async expectSuccessMessage(message: string = 'Successfully Saved'): Promise<void> {
    await expect(
      this.page.locator('.oxd-toast-content').getByText(message, { exact: true })
    ).toBeVisible();
  }

  async expectSaveSuccessful(): Promise<void> {
    await this.expectSuccessMessage();
  }
}