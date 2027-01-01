import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InvoicePage } from '../pages/InvoicePage';
test('E2E_001 - Complete customer purchase journey', async ({ page }) => {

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
    // Retrieve unit price
    const productPrice = await page.locator('[data-test="product-price"]')
        .innerText();

    const unitPrice = Number(productPrice.replace('$', '').trim());

    // Calculate expected total
    const quantity = 2;
    const expectedTotal = '$' + (unitPrice * quantity).toFixed(2);

    // Update product quantity
    await cartPage.updateQuantity(quantity);

    // Verify updated cart
    await expect(page.locator('[data-test="cart-quantity"]'))
        .toHaveText(String(quantity));

    await expect(page.locator('[data-test="product-quantity"]'))
        .toHaveValue(String(quantity));

    await expect(page.locator('[data-test="line-price"]'))
        .toHaveText(expectedTotal);

    await expect(page.locator('[data-test="cart-total"]'))
        .toHaveText(expectedTotal);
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


test('E2E_002 - Complete purchase and validate generated invoice', async ({ page }) => {

    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const loginPage = new LoginPage(page);
    const checkoutPage = new CheckoutPage(page);
    const invoicePage = new InvoicePage(page);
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
    // Retrieve unit price
    const productPrice = await page.locator('[data-test="product-price"]')
        .innerText();

    const unitPrice = Number(productPrice.replace('$', '').trim());

    // Calculate expected total
    const quantity = 2;
    const expectedTotal = '$' + (unitPrice * quantity).toFixed(2);

    // Update product quantity
    await cartPage.updateQuantity(quantity);

    // Verify updated cart
    await expect(page.locator('[data-test="cart-quantity"]'))
        .toHaveText(String(quantity));

    await expect(page.locator('[data-test="product-quantity"]'))
        .toHaveValue(String(quantity));

    await expect(page.locator('[data-test="line-price"]'))
        .toHaveText(expectedTotal);

    await expect(page.locator('[data-test="cart-total"]'))
        .toHaveText(expectedTotal);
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
    // Capture newly generated invoice number
    const confirmation = page.getByText(
        /Thanks for your order! Your invoice number is INV-\d+/
    );

    await expect(confirmation).toBeVisible();

    const confirmationText = await confirmation.innerText();
    const invoiceNumber = confirmationText.match(/INV-\d+/)?.[0];

    expect(invoiceNumber).toBeDefined();

    console.log('Generated Invoice:', invoiceNumber);
    console.log('Expected Amount:', expectedTotal);

    // Navigate to customer invoices using POM
    await invoicePage.openFromMenu();

    await expect(page.locator('[data-test="page-title"]'))
        .toHaveText('Invoices');

    // Find the newly generated invoice
    const invoiceRow = invoicePage.invoiceRows.filter({
        has: page.getByText(invoiceNumber!, { exact: true })
    });

    await expect(invoiceRow).toBeVisible();

    // Verify invoice amount against shopping cart total
    await expect(invoiceRow).toContainText(expectedTotal);

    // Open invoice details using POM
    await invoicePage.openDetails(invoiceRow);

    // Verify invoice number
    await expect(page.locator('[data-test="invoice-number"]'))
        .toHaveValue(invoiceNumber!);

    // Verify invoice total
    const actualAmount = await page.locator('[data-test="total"]')
        .inputValue();

    expect(actualAmount.replace(/\s/g, '')).toBe(expectedTotal);

    console.log('Actual Invoice Amount:', actualAmount);
});