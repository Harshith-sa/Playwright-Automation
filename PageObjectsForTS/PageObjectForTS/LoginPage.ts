
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    page: Page;
    username: Locator;
    password: Locator;
    loginBtn: Locator;

    constructor(page: Page) {

        this.page = page;
        this.username = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.loginBtn = page.locator('#login');

    }

    async goto() {

        await this.page.goto(
            'https://rahulshettyacademy.com/client/#/auth/login'
        );

    }

    async validLogin(user: string, pass: string) {

        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginBtn.click();

        await this.page.waitForLoadState('networkidle');

    }
}
