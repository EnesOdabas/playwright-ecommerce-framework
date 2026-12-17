const { test, expect } = require('../fixtures/pages');

test.describe('Home page', () => {
  test('loads with the correct title', async ({ homePage, page }) => {
    await homePage.goto();
    await expect(page).toHaveTitle(/Practice Software Testing/);
  });

  test('search returns matching products', async ({ homePage }) => {
    await homePage.goto();
    await homePage.searchFor('hammer');
    await expect(homePage.productNames.first()).toContainText(/hammer/i);
  });
});
