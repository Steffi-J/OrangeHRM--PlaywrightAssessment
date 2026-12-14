import { test } from '../fixtures/base.fixture.js';
import employeeTestData from '../test-data/employees.json' with { type: 'json' };

function createEmployeeData() {
  const suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  const randomLetters = Array.from({ length: 2 }, () =>
    String.fromCharCode(65 + Math.floor(Math.random() * 26))
  ).join('');
  const template = employeeTestData.addEmployee;

  return {
    ...template,
    firstName: `${template.firstName}${randomLetters}`,
    employeeId: template.employeeId.replace('{{employeeId}}', suffix.slice(-8)),
  };
}

const employee = createEmployeeData();

test.describe.serial('Employee management', () => {
  test('creates an employee', async ({ employeePage, adminLogin }) => {
    void adminLogin;

    await employeePage.goto();
    await employeePage.fillEmployeeDetails(
      employee.firstName,
      employee.middleName,
      employee.lastName,
      employee.employeeId
    );
    await employeePage.save();
    await employeePage.expectSuccessMessage();
    await employeePage.expectEmployeeAdded();
  });

  test('updates the created employee', async ({ employeePage, adminLogin }) => {
    void adminLogin;
    await employeePage.gotoEmployeeList();
    await employeePage.editEmployeeById(employee.employeeId);
    await employeePage.editEmployeeName(
      employee.firstName,
      employee.middleName,
      `${employee.lastName}Updated`
    );
    await employeePage.saveEmployeeEdit();
    await employeePage.expectSuccessMessage();
  });

  test('deletes the created employee', async ({ employeePage, adminLogin }) => {
    void adminLogin;
    await employeePage.gotoEmployeeList();
    await employeePage.deleteEmployeeById(employee.employeeId);
  });
});