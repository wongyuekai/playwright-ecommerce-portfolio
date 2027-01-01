import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InvoicePage } from '../pages/InvoicePage';
test('INVOICE_001 - Verify customer invoice listing', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const invoicePage = new InvoicePage(page);

  await loginPage.open();

  await loginPage.login(
    process.env.TEST_EMAIL!,
    process.env.TEST_PASSWORD!
  );

  await invoicePage.open();

  // Verify invoice listing page
  await expect(page.locator('[data-test="page-title"]'))
    .toHaveText('Invoices');

  const firstInvoice = invoicePage.invoiceRows.first();

  await expect(firstInvoice).toBeVisible();

  // Verify invoice number
  await expect(firstInvoice).toContainText(/INV-/);

  // Verify Details button
  await expect(firstInvoice.getByText('Details', { exact: true }))
    .toBeVisible();

  // Verify invoice date format
  await expect(firstInvoice).toContainText(/\d{4}-\d{2}-\d{2}/);

  // Verify invoice amount format
  await expect(firstInvoice).toContainText(/\$\d+\.\d{2}/);

});


test('INVOICE_002 - Verify invoice details against invoice listing', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const invoicePage = new InvoicePage(page);

  await loginPage.open();

  await loginPage.login(
    process.env.TEST_EMAIL!,
    process.env.TEST_PASSWORD!
  );

  await invoicePage.open();

  const firstInvoice = invoicePage.invoiceRows.first();

  await expect(firstInvoice).toBeVisible();

  // Capture invoice data from listing
  const invoiceText = await firstInvoice.innerText();

  const invoiceNumber = invoiceText.match(/INV-\d+/)?.[0];
  const invoiceAmount = invoiceText.match(/\$\d+\.\d{2}/)?.[0];

  expect(invoiceNumber).toBeDefined();
  expect(invoiceAmount).toBeDefined();

  console.log('Invoice Number:', invoiceNumber);
  console.log('Invoice Amount:', invoiceAmount);

  // Open invoice details
  await invoicePage.openDetails(firstInvoice);

  await expect(page.getByText('Invoice Number'))
    .toBeVisible();

  // Verify invoice number
  await expect(page.locator('[data-test="invoice-number"]'))
    .toHaveValue(invoiceNumber!);

  // Verify invoice amount
  const actualAmount = await page.locator('[data-test="total"]')
    .inputValue();

  expect(actualAmount.replace(/\s/g, '')).toBe(invoiceAmount);

});