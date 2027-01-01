import { Page } from '@playwright/test';

export class CheckoutPage {

    constructor(private page: Page) { }

    async proceedToBilling() {
        await this.page.locator('[data-test="proceed-2"]').click();
    }

    async fillHouseNumber(houseNumber: string) {
        await this.page.locator('[data-test="house_number"]')
            .fill(houseNumber);

        await this.page.locator('[data-test="house_number"]').blur();
    }

    async proceedToPayment() {
        await this.page.locator('[data-test="proceed-3"]').click();
    }

    async selectPaymentMethod(method: string) {
        await this.page.locator('[data-test="payment-method"]')
            .selectOption(method);
    }

    async finishPayment() {
        await this.page.locator('[data-test="finish"]').click();
    }

    async confirmOrder() {
        await this.page.getByRole('button', {
            name: 'Confirm',
            exact: true
        }).click();
    }
    async clearBillingAddress() {
        await this.page.locator('[data-test="street"]').fill('');
        await this.page.locator('[data-test="city"]').fill('');
        await this.page.locator('[data-test="postal_code"]').fill('');
        await this.page.locator('[data-test="house_number"]').fill('');
        await this.page.locator('[data-test="state"]').fill('');
    }
}