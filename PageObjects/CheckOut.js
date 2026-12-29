const { expect } = require("@playwright/test");

class CheckOut {

    constructor(page) {
        this.page = page;
        this.checkoutBtn = page.locator("text=Checkout");
        this.dropdowns = page.locator(".ta-results");
        this.placeorderBtn = page.locator('.action__submit ');
    }

    async checkoutprocess() {
        await this.page.locator('div li').first().waitFor();
       // await expect(this.page.locator('h3:has-text("ADIDAS ORIGINAL")')).toBeVisible();
        await this.checkoutBtn.click();
    }

    async fieldsFeedingtoPlaceOrder() {
        await this.page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 })
        //const dropdown = page.locator(".ta-results");
        await this.dropdowns.waitFor();
        const optionsCount = await this.dropdowns.locator("button").count();
        for (let i = 0; i < optionsCount; ++i) {
            const text = await this.dropdowns.locator("button").nth(i).textContent();
            if (text === " India") //(text.trim() === "India") 
            {
                await this.dropdowns.locator("button").nth(i).click();
                break;
            }
        }
    }
    async clickingPlaceOrder(rmail) {
        await expect(this.page.locator('.user__name  label[type="text"]')).toHaveText(rmail);
        await this.placeorderBtn.click();
    }
}
module.exports = { CheckOut };