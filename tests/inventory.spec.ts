import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';

test.describe('Inventory', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('the product list is not empty', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.inventoryItems).not.toHaveCount(0);
  });

  test('adding an item updates the cart badge', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  /**
   * DEMO TEST — this one is meant to be broken on purpose.
   *
   * To show your teammate a red pipeline: flip EXPECTED_ITEM_COUNT below
   * to any wrong number, commit, and push. The CI workflow will fail,
   * and the HTML report artifact will show exactly why.
   *
   * Flip it back to 6 afterward so the pipeline goes green again.
   */
  test('DEMO: product count matches the expected catalog size', async ({ page }) => {
    const EXPECTED_ITEM_COUNT = 1; // saucedemo.com always ships 6 products
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.inventoryItems).toHaveCount(EXPECTED_ITEM_COUNT);
  });
});
