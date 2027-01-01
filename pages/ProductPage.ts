import { Page } from '@playwright/test';

export class ProductPage {

    constructor(private page: Page) { }

    async open() {
        await this.page.goto('https://practicesoftwaretesting.com/');
    }

    async search(keyword: string) {
        await this.page.locator('[data-test="search-query"]').fill(keyword);
        await this.page.locator('[data-test="search-submit"]').click();
    }

    async selectFirstProduct() {
        await this.page.locator('[data-test="product-name"]').first().click();
    }

    async addToCart() {
        await this.page.locator('[data-test="add-to-cart"]').click();
    }

}