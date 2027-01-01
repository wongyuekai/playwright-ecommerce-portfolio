import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
test('CART_001 - Add product to cart', async ({ page }) => {

  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await productPage.open();
  await productPage.search('hammer');

  await expect(page.getByText(/products found for 'hammer'/))
    .toBeVisible();

  await productPage.selectFirstProduct();

  const productName =
    await page.locator('[data-test="product-name"]').innerText();

  const productPrice =
    await page.locator('[data-test="unit-price"]').innerText();

  const expectedPrice =
    '$' + productPrice.replace('$', '').trim();

  await productPage.addToCart();

  await expect(page.getByRole('alert', {
    name: 'Product added to shopping cart'
  })).toContainText('Product added to shopping cart.');

  await expect(page.locator('[data-test="cart-quantity"]'))
    .toHaveText('1');

  await cartPage.open();

  // Verify shopping cart details
  await expect(page.locator('[data-test="product-quantity"]'))
    .toHaveValue('1');

  await expect(page.locator('[data-test="product-title"]'))
    .toHaveText(productName);

  await expect(page.locator('[data-test="product-price"]'))
    .toHaveText(expectedPrice);

  await expect(page.locator('[data-test="line-price"]'))
    .toHaveText(expectedPrice);

  await expect(page.locator('[data-test="cart-total"]'))
    .toHaveText(expectedPrice);

});


test('CART_002 - Update product quantity', async ({ page }) => {

  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await productPage.open();
  await productPage.search('hammer');

  await expect(page.getByText(/products found for 'hammer'/))
    .toBeVisible();

  await productPage.selectFirstProduct();
  await productPage.addToCart();
  await cartPage.open();

  // Retrieve unit price
  const productPrice =
    await page.locator('[data-test="product-price"]').innerText();

  const unitPrice = Number(productPrice.replace('$', '').trim());

  const quantity = 3;
  const expectedTotal = '$' + (unitPrice * quantity).toFixed(2);

  // Update quantity using Page Object
  await cartPage.updateQuantity(quantity);

  // Verify quantity and prices
  await expect(page.locator('[data-test="cart-quantity"]'))
    .toHaveText(String(quantity));

  await expect(page.locator('[data-test="product-quantity"]'))
    .toHaveValue(String(quantity));

  await expect(page.locator('[data-test="product-price"]'))
    .toHaveText(productPrice.trim());

  await expect(page.locator('[data-test="line-price"]'))
    .toHaveText(expectedTotal);

  await expect(page.locator('[data-test="cart-total"]'))
    .toHaveText(expectedTotal);

});


test('CART_003 - Remove product from shopping cart', async ({ page }) => {

  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await productPage.open();
  await productPage.search('hammer');

  await expect(page.getByText(/products found for 'hammer'/))
    .toBeVisible();

  const productName = await page.locator('[data-test="product-name"]')
    .first().innerText();

  await productPage.selectFirstProduct();
  await productPage.addToCart();
  await cartPage.open();

  // Verify product before removal
  await expect(page.locator('[data-test="product-title"]'))
    .toHaveText(productName);

  await expect(page.locator('[data-test="product-quantity"]'))
    .toHaveValue('1');

  // Remove product
  await cartPage.removeProduct();

  // Verify empty cart message
  await expect(page.getByText(
    'The cart is empty. Nothing to display.',
    { exact: true }
  )).toBeVisible();

  // Verify no product remains
  await expect(page.locator('[data-test="product-title"]'))
    .toHaveCount(0);

  // Verify cart quantity is hidden
  await expect(page.locator('[data-test="cart-quantity"]'))
    .toBeHidden();

  // Verify cart total is hidden
  await expect(page.locator('[data-test="cart-total"]'))
    .toBeHidden();

  // Verify shopping cart icon is hidden
  await expect(page.locator('[data-test="nav-cart"]'))
    .toBeHidden();

});