
import { Page, Locator } from '@playwright/test';

export class DashBoard {

    page: Page;
    products: Locator;
    productsTitles: Locator;
    cartBtn: Locator;

    constructor(page: Page) {

        this.page = page;
        this.products = page.locator('.card-body');
        this.productsTitles = page.locator('.card-body b');
        this.cartBtn = page.locator('[routerlink*="cart"]');

    }

    async SearchProductAndaddToCart(productName: string) {

        const titles = await this.page
            .locator('.card-body b')
            .allTextContents();

        console.log(titles);

        const count = await this.products.count();

        for (let i = 0; i < count; i++) {

            const productTitle = await this.products
                .nth(i)
                .locator('b')
                .textContent();

            if (productTitle?.trim() === productName) {

                console.log(
                    "Condition satisfied and product name is matching!!!"
                );

                await this.products
                    .nth(i)
                    .locator('text= Add To Cart')
                    .click();

                break;
            }
        }
    }

    async navigateToCart() {

        await this.cartBtn.click();

    }
}
