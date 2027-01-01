import { Page } from '@playwright/test';

export class CartPage {

    constructor(private page: Page) { }

    async open() {
        await this.page.locator('[data-test="nav-cart"]').click();
    }

    async updateQuantity(quantity: number) {
        await this.page.locator('[data-test="product-quantity"]')
            .fill(String(quantity));

        await this.page.getByText('Cart1Sign in2Billing').click();
    }

    async proceedToCheckout() {
        await this.page.locator('[data-test="proceed-1"]').click();
    }
    async removeProduct() {
        await this.page.locator('.btn.btn-danger').click();
    }
}