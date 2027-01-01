
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
test('CHECKOUT_001 - Proceed to checkout successfully', async ({ page }) => {

  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await productPage.open();

  // Verify homepage is ready
  await expect(page.locator('[data-test="search-query"]'))
    .toBeVisible({ timeout: 15000 });

  // Search for product
  await productPage.search('hammer');

  await expect(page.getByText(/products found for 'hammer'/))
    .toBeVisible();

  // Wait for search results
  const firstProduct = page.locator('[data-test="product-name"]').first();

  await expect(firstProduct).toContainText(/hammer/i);

  // Capture and select product
  const productName = await firstProduct.innerText();

  await productPage.selectFirstProduct();
  await productPage.addToCart();
  await cartPage.open();

  // Verify shopping cart
  await expect(page.locator('[data-test="product-title"]'))
    .toHaveText(productName);

  await expect(page.locator('[data-test="product-quantity"]'))
    .toHaveValue('1');

  // Proceed to checkout
  await cartPage.proceedToCheckout();

  // Verify sign-in stage
  await expect(page.getByRole('heading', {
    name: 'Login',
    exact: true
  })).toBeVisible();

});


test('CHECKOUT_002 - Sign in during checkout', async ({ page }) => {

  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);
  const loginPage = new LoginPage(page);
  const checkoutPage = new CheckoutPage(page);

  await productPage.open();

  // Verify homepage is ready
  await expect(page.locator('[data-test="search-query"]'))
    .toBeVisible({ timeout: 15000 });

  // Search for product
  await productPage.search('hammer');

  await expect(page.getByText(/products found for 'hammer'/))
    .toBeVisible();

  // Capture matching product
  const firstProduct = page.locator('[data-test="product-name"]').first();

  await expect(firstProduct).toContainText(/hammer/i);

  const productName = await firstProduct.innerText();

  await productPage.selectFirstProduct();
  await productPage.addToCart();
  await cartPage.open();

  // Verify shopping cart
  await expect(page.locator('[data-test="product-title"]'))
    .toHaveText(productName);

  await expect(page.locator('[data-test="product-quantity"]'))
    .toHaveValue('1');

  // Proceed to checkout
  await cartPage.proceedToCheckout();

  await expect(page.getByRole('heading', {
    name: 'Login',
    exact: true
  })).toBeVisible();

  // Login during checkout
  await loginPage.login(
    process.env.TEST_EMAIL!,
    process.env.TEST_PASSWORD!
  );

  // Verify customer can proceed
  await expect(page.locator('[data-test="proceed-2"]'))
    .toBeEnabled();

  await checkoutPage.proceedToBilling();

  // Verify billing address stage
  await expect(page.getByRole('heading', {
    name: 'Billing Address',
    exact: true
  })).toBeVisible();

});


test('CHECKOUT_003 - Validate mandatory billing fields', async ({ page }) => {

  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);
  const loginPage = new LoginPage(page);
  const checkoutPage = new CheckoutPage(page);

  await productPage.open();

  // Verify homepage is ready
  await expect(page.locator('[data-test="search-query"]'))
    .toBeVisible({ timeout: 15000 });

  await productPage.search('hammer');

  await expect(page.getByText(/products found for 'hammer'/))
    .toBeVisible();

  const firstProduct = page.locator('[data-test="product-name"]').first();

  await expect(firstProduct).toContainText(/hammer/i);

  const productName = await firstProduct.innerText();

  await productPage.selectFirstProduct();
  await productPage.addToCart();
  await cartPage.open();

  // Verify shopping cart
  await expect(page.locator('[data-test="product-title"]'))
    .toHaveText(productName);

  await expect(page.locator('[data-test="product-quantity"]'))
    .toHaveValue('1');

  await cartPage.proceedToCheckout();

  // Verify sign-in stage
  await expect(page.getByRole('heading', {
    name: 'Login',
    exact: true
  })).toBeVisible();

  await loginPage.login(
    process.env.TEST_EMAIL!,
    process.env.TEST_PASSWORD!
  );

  // Verify customer is authenticated
  await expect(page.locator('[data-test="nav-menu"]'))
    .toBeVisible();

  await expect(page.locator('[data-test="proceed-2"]'))
    .toBeEnabled();

  await checkoutPage.proceedToBilling();

  // Verify billing stage
  await expect(page.getByRole('heading', {
    name: 'Billing Address',
    exact: true
  })).toBeVisible();

  // Clear mandatory billing fields
  await checkoutPage.clearBillingAddress();

  // Verify all five billing fields are empty
  await expect(page.locator('[data-test="street"]')).toHaveValue('');
  await expect(page.locator('[data-test="city"]')).toHaveValue('');
  await expect(page.locator('[data-test="postal_code"]')).toHaveValue('');
  await expect(page.locator('[data-test="house_number"]')).toHaveValue('');
  await expect(page.locator('[data-test="state"]')).toHaveValue('');

  // Verify customer cannot proceed to payment
  await expect(page.getByRole('button', {
    name: 'Proceed to checkout',
    exact: true
  })).toBeDisabled();

  // Verify customer remains at billing stage
  await expect(page.getByRole('heading', {
    name: 'Billing Address',
    exact: true
  })).toBeVisible();

});


test('CHECKOUT_004 - Complete billing information', async ({ page }) => {

  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);
  const loginPage = new LoginPage(page);
  const checkoutPage = new CheckoutPage(page);

  await productPage.open();

  // Verify homepage is ready
  await expect(page.locator('[data-test="search-query"]'))
    .toBeVisible({ timeout: 15000 });

  // Search for product
  await productPage.search('hammer');

  await expect(page.getByText(/products found for 'hammer'/))
    .toBeVisible();

  const firstProduct = page.locator('[data-test="product-name"]').first();

  await expect(firstProduct).toContainText(/hammer/i);

  const productName = await firstProduct.innerText();

  await productPage.selectFirstProduct();
  await productPage.addToCart();
  await cartPage.open();

  // Verify shopping cart
  await expect(page.locator('[data-test="product-title"]'))
    .toHaveText(productName);

  await expect(page.locator('[data-test="product-quantity"]'))
    .toHaveValue('1');

  await cartPage.proceedToCheckout();

  // Verify sign-in stage
  await expect(page.getByRole('heading', {
    name: 'Login',
    exact: true
  })).toBeVisible();

  // Login with valid credentials
  await loginPage.login(
    process.env.TEST_EMAIL!,
    process.env.TEST_PASSWORD!
  );

  // Verify customer is authenticated
  await expect(page.locator('[data-test="nav-menu"]'))
    .toBeVisible();

  await expect(page.locator('[data-test="proceed-2"]'))
    .toBeEnabled();

  await checkoutPage.proceedToBilling();

  // Verify billing address stage
  await expect(page.getByRole('heading', {
    name: 'Billing Address',
    exact: true
  })).toBeVisible();

  // Prepare billing test data
  const postalCode = '47000';
  const houseNumber = '34';

  // Wait for customer billing profile
  await expect(page.locator('[data-test="postal_code"]'))
    .toHaveValue(postalCode);

  // Complete house number
  await checkoutPage.fillHouseNumber(houseNumber);

  // Verify billing information
  await expect(page.locator('[data-test="postal_code"]'))
    .toHaveValue(postalCode);

  await expect(page.locator('[data-test="house_number"]'))
    .toHaveValue(houseNumber);

  // Verify remaining address fields
  await expect(page.locator('[data-test="street"]')).toHaveValue(/\S/);
  await expect(page.locator('[data-test="city"]')).toHaveValue(/\S/);
  await expect(page.locator('[data-test="state"]')).toHaveValue(/\S/);

  // Verify customer can proceed to payment
  await expect(page.locator('[data-test="proceed-3"]'))
    .toBeEnabled();

  // Confirm house number has not been cleared
  await expect(page.locator('[data-test="house_number"]'))
    .toHaveValue(houseNumber);

  await checkoutPage.proceedToPayment();

  // Verify payment stage
  await expect(page.getByRole('heading', {
    name: 'Payment',
    exact: true
  })).toBeVisible();

  await expect(page.locator('[data-test="payment-method"]'))
    .toBeVisible();

});