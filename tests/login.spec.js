const { test, expect } = require('../fixtures/pages');

test.describe('Login', () => {
  test('valid user can log in', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01');
    await expect(page).toHaveURL(/account/);
  });

  test('invalid credentials show an error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('wrong@example.com', 'WrongPass123');
    await expect(loginPage.errorMessage).toBeVisible();
  });
});
