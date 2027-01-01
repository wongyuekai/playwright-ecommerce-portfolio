import { Page, Locator } from '@playwright/test';

export class InvoicePage {

    constructor(private page: Page) { }

    async open() {
        await this.page.locator('[data-test="nav-invoices"]').click();
    }

    async openFromMenu() {
        await this.page.locator('[data-test="nav-menu"]').click();
        await this.page.getByRole('link', { name: /My account/i }).click();
        await this.open();
    }

    get invoiceRows() {
        return this.page.locator('tbody tr');
    }

    async openDetails(invoiceRow: Locator) {
        await invoiceRow.getByRole('link', { name: 'Details' }).click();
    }

}