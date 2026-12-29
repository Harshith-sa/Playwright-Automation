class DashBoard {

    constructor(page) {
        this.page = page;
        this.products = page.locator('.card-body');
        this.productsTitles = page.locator('.card-body b');
        this.cartBtn = page.locator('[routerlink*="cart"]');
    }

    async SearchProductAndaddToCart(productName) {
        const titles = await this.page.locator('.card-body b').allTextContents();
        console.log(titles);
        const count = await this.products.count();
        for (let i = 0; i < count; i++) {

            if (await this.products.nth(i).locator('b').textContent() == productName) {

                console.log("Condition satisfied and product name is matching!!!");

                //in playwright, we can use the locator by thier text content to the click button
                await this.products.nth(i).locator('text= Add To Cart').click();

                break;
            }
        }
    }

    async navigateToCart() {
        await this.cartBtn.click();
    }


}

 module.exports = {DashBoard};