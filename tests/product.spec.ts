import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
test('PRODUCT_001 - Search product by valid keyword', async ({ page }) => {
  const productPage = new ProductPage(page);

  await productPage.open();
  await productPage.search('hammer');
  const products = page.locator('[data-test="product-name"]');

  const resultMessage = page.getByText(/products found for 'hammer'/i);
  await expect(resultMessage).toBeVisible();

  await expect.poll(async () => {
    const expectedCount = parseInt(await resultMessage.innerText(), 10);
    const actualCount = await products.count();
    return expectedCount > 0 && actualCount === expectedCount;
  }).toBe(true);

  const productCount = await products.count();
  expect(productCount).toBeGreaterThan(0);

  for (let i = 0; i < productCount; i++) {
    await expect(products.nth(i)).toContainText('hammer', { ignoreCase: true });
  }
});

test('PRODUCT_002 - Search non-existing product', async ({ page }) => {

  const productPage = new ProductPage(page);

  await productPage.open();

  // Wait for initial products to finish loading
  await expect(page.locator('[data-test="product-name"]').first())
    .toBeVisible({ timeout: 15000 });

  // Search for non-existing product
  await productPage.search('xyz123abc');

  // Wait for search result message
  await expect(page.getByText('There are no products found'))
    .toBeVisible({ timeout: 15000 });

  // Verify no products are returned
  const products = page.locator('[data-test="product-name"]');

  await expect(products).toHaveCount(0);

});

test('PRODUCT_003 - Verify product details', async ({ page }) => {

  const productPage = new ProductPage(page);

  await productPage.open();
  await productPage.search('hammer');

  await expect(page.getByText(/products found for 'hammer'/))
    .toBeVisible();

  // Capture product name and price
  const productName = await page.locator('[data-test="product-name"]')
    .first().innerText();

  const productPrice = await page.locator('[data-test="product-price"]')
    .first().innerText();

  // Select product
  await productPage.selectFirstProduct();

  // Verify product details
  await expect(page.locator('[data-test="unit-price"]'))
    .toHaveText(productPrice.replace('$', '').trim());

  await expect(page.locator('[data-test="product-name"]'))
    .toHaveText(productName);

});

