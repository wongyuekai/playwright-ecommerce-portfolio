import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('PAYMENT_001 - Successful Cash on Delivery payment', async ({ page }) => {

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

  const firstProduct = page.locator('[data-test="product-name"]')
    .filter({ hasText: /hammer/i })
    .first();

  await expect(firstProduct).toBeVisible({ timeout: 15000 });

  const productName = await firstProduct.innerText();

  await firstProduct.click();
  await productPage.addToCart();
  await cartPage.open();

  // Verify shopping cart
  await expect(page.locator('[data-test="product-title"]'))
    .toHaveText(productName);

  await expect(page.locator('[data-test="product-quantity"]'))
    .toHaveValue('1');

  await cartPage.proceedToCheckout();

  // Verify login stage
  await expect(page.getByRole('heading', {
    name: 'Login',
    exact: true
  })).toBeVisible();

  await loginPage.login(
    process.env.TEST_EMAIL!,
    process.env.TEST_PASSWORD!
  );

  // Verify authentication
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

  const postalCode = '47000';
  const houseNumber = '34';

  await expect(page.locator('[data-test="postal_code"]'))
    .toHaveValue(postalCode);

  await checkoutPage.fillHouseNumber(houseNumber);

  // Verify billing information
  await expect(page.locator('[data-test="postal_code"]'))
    .toHaveValue(postalCode);

  await expect(page.locator('[data-test="house_number"]'))
    .toHaveValue(houseNumber);

  await expect(page.locator('[data-test="street"]')).toHaveValue(/\S/);
  await expect(page.locator('[data-test="city"]')).toHaveValue(/\S/);
  await expect(page.locator('[data-test="state"]')).toHaveValue(/\S/);

  await expect(page.locator('[data-test="proceed-3"]'))
    .toBeEnabled();

  await expect(page.locator('[data-test="house_number"]'))
    .toHaveValue(houseNumber);

  await checkoutPage.proceedToPayment();

  // Verify payment stage
  await expect(page.getByRole('heading', {
    name: 'Payment',
    exact: true
  })).toBeVisible();

  // Select payment method
  const paymentMethod = 'cash-on-delivery';

  await checkoutPage.selectPaymentMethod(paymentMethod);

  await expect(page.locator('[data-test="payment-method"]'))
    .toHaveValue(paymentMethod);

  // Complete payment
  await expect(page.locator('[data-test="finish"]'))
    .toBeEnabled();

  await checkoutPage.finishPayment();

  // Verify payment success
  await expect(page.locator('[data-test="payment-success-message"]'))
    .toHaveText('Payment was successful');

  // Verify Confirm button
  await expect(page.getByRole('button', {
    name: 'Confirm',
    exact: true
  })).toBeVisible();

  await expect(page.getByRole('button', {
    name: 'Confirm',
    exact: true
  })).toBeEnabled();

  await checkoutPage.confirmOrder();

  // Verify order completion and invoice generation
  await expect(page.getByText(
    /Thanks for your order! Your invoice number is INV-/
  )).toBeVisible();

});


test('PAYMENT_002 - Validate missing payment method', async ({ page }) => {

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

  // Verify login stage
  await expect(page.getByRole('heading', {
    name: 'Login',
    exact: true
  })).toBeVisible();

  await loginPage.login(
    process.env.TEST_EMAIL!,
    process.env.TEST_PASSWORD!
  );

  // Verify authentication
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

  const postalCode = '47000';
  const houseNumber = '34';

  await expect(page.locator('[data-test="postal_code"]'))
    .toHaveValue(postalCode);

  await checkoutPage.fillHouseNumber(houseNumber);

  // Verify billing information
  await expect(page.locator('[data-test="postal_code"]'))
    .toHaveValue(postalCode);

  await expect(page.locator('[data-test="house_number"]'))
    .toHaveValue(houseNumber);

  await expect(page.locator('[data-test="street"]')).toHaveValue(/\S/);
  await expect(page.locator('[data-test="city"]')).toHaveValue(/\S/);
  await expect(page.locator('[data-test="state"]')).toHaveValue(/\S/);

  await expect(page.locator('[data-test="proceed-3"]'))
    .toBeEnabled();

  await expect(page.locator('[data-test="house_number"]'))
    .toHaveValue(houseNumber);

  await checkoutPage.proceedToPayment();

  // Verify payment stage
  await expect(page.getByRole('heading', {
    name: 'Payment',
    exact: true
  })).toBeVisible();

  // Verify payment method dropdown is displayed
  await expect(page.locator('[data-test="payment-method"]'))
    .toBeVisible();

  // Verify no payment method is selected
  await expect(page.locator('[data-test="payment-method"]'))
    .toHaveValue('');

  // Verify Check payment button is visible
  await expect(page.locator('[data-test="finish"]'))
    .toBeVisible();

  // Verify Check payment button is disabled
  await expect(page.locator('[data-test="finish"]'))
    .toBeDisabled();

  // Verify payment success message is not displayed
  await expect(page.locator('[data-test="payment-success-message"]'))
    .not.toBeVisible();

  // Verify customer remains at payment stage
  await expect(page.getByRole('heading', {
    name: 'Payment',
    exact: true
  })).toBeVisible();

});


test('PAYMENT_003 - Validate missing mandatory payment details', async ({ page }) => {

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

  // Verify login stage
  await expect(page.getByRole('heading', {
    name: 'Login',
    exact: true
  })).toBeVisible();

  await loginPage.login(
    process.env.TEST_EMAIL!,
    process.env.TEST_PASSWORD!
  );

  // Verify authentication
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

  const postalCode = '47000';
  const houseNumber = '34';

  await expect(page.locator('[data-test="postal_code"]'))
    .toHaveValue(postalCode);

  await checkoutPage.fillHouseNumber(houseNumber);

  // Verify billing information
  await expect(page.locator('[data-test="postal_code"]'))
    .toHaveValue(postalCode);

  await expect(page.locator('[data-test="house_number"]'))
    .toHaveValue(houseNumber);

  await expect(page.locator('[data-test="street"]')).toHaveValue(/\S/);
  await expect(page.locator('[data-test="city"]')).toHaveValue(/\S/);
  await expect(page.locator('[data-test="state"]')).toHaveValue(/\S/);

  await expect(page.locator('[data-test="proceed-3"]'))
    .toBeEnabled();

  await expect(page.locator('[data-test="house_number"]'))
    .toHaveValue(houseNumber);

  await checkoutPage.proceedToPayment();

  // Verify payment stage
  await expect(page.getByRole('heading', {
    name: 'Payment',
    exact: true
  })).toBeVisible();


  // Select Credit Card payment method
  await checkoutPage.selectPaymentMethod('credit-card');

  // Verify payment method
  await expect(page.locator('[data-test="payment-method"]'))
    .toHaveValue('credit-card');

  // Submit without entering credit card details
  await checkoutPage.finishPayment();

  // Verify payment validation error
  await expect(page.locator('[data-test="payment-error-message"]'))
    .toBeVisible();

});