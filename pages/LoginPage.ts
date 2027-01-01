import { Page } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) { }

    async open() {
        await this.page.goto('https://practicesoftwaretesting.com/');
        await this.page.locator('[data-test="nav-sign-in"]').click();
    }

    async login(email: string, password: string) {
        await this.page.locator('[data-test="email"]').fill(email);
        await this.page.locator('[data-test="password"]').fill(password);
        await this.page.locator('[data-test="login-submit"]').click();
    }
    async logout() {
        await this.page.locator('[data-test="nav-menu"]').click();
        await this.page.locator('[data-test="nav-sign-out"]').click();
    }
}