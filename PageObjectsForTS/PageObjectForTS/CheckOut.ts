
import { Page, Locator, expect } from '@playwright/test';

export class CheckOut {

    page: Page;
    checkoutBtn: Locator;
    dropdowns: Locator;
    placeorderBtn: Locator;

    constructor(page: Page) {

        this.page = page;
        this.checkoutBtn = page.locator("text=Checkout");
        this.dropdowns = page.locator(".ta-results");
        this.placeorderBtn = page.locator('.action__submit');

    }

    async checkoutprocess() {

        await this.page.locator('div li').first().waitFor();

        await this.checkoutBtn.click();

    }

    async fieldsFeedingtoPlaceOrder() {

        await this.page
            .getByPlaceholder('Select Country')
            .pressSequentially("ind", { delay: 150 });

        await this.dropdowns.waitFor();

        const optionsCount = await this.dropdowns
            .locator("button")
            .count();

        for (let i = 0; i < optionsCount; ++i) {

            const text = await this.dropdowns
                .locator("button")
                .nth(i)
                .textContent();

            if (text?.trim() === "India") {

                await this.dropdowns
                    .locator("button")
                    .nth(i)
                    .click();

                break;
            }
        }
    }

    async clickingPlaceOrder(rmail: string) {

        await expect(
            this.page.locator('.user__name label[type="text"]')
        ).toHaveText(rmail);

        await this.placeorderBtn.click();

    }
}
