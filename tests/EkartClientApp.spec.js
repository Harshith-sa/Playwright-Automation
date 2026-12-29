const { test, expect } = require('@playwright/test');

// Practising GitHub Actions CI/CD push trigger
test('Ekart application test', async ({ page }) => {
    const eMail = 'harshi123@gmail.com';
    const products = page.locator('.card-body');
    const productName = "ADIDAS ORIGINAL";

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await page.locator('#userEmail').fill(eMail);
    await page.locator('#userPassword').fill('Harshi@123');
    await page.locator('#login').click();

    await page.waitForLoadState('networkidle');
    await page.locator('.card-body').first().waitFor();
    console.log(await page.locator('.card-body b').allTextContents());

    const count = await products.count();

    for (let i = 0; i < count; i++) {

        if (await products.nth(i).locator('b').textContent() == productName) {

            console.log("Condition satisfied and product name is matching!!!");

            //in playwright, we can use the locator by thier text content to the click button
            await products.nth(i).locator('text= Add To Cart').click();

            break;
        }
    }
    // await page.pause();

    //or 
    // const product = page.locator('.card-body')
    //     .filter({ hasText: 'ADIDAS ORIGINAL' });

    // await product.locator('text=Add To Cart').click();

    await page.locator('[routerlink*="cart"]').click();
    await page.locator('div li').first().waitFor();
    const bool = await page.locator('h3:has-text("ADIDAS ORIGINAL")').isVisible();
    expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();

    await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 })
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for (let i = 0; i < optionsCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " India") //(text.trim() === "India") 
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    await expect(page.locator('.user__name  label[type="text"]')).toHaveText(eMail);
    await page.locator('.action__submit ').click();
    await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');

    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(orderId)

    // await page.locator(".btn-custom[routerlink='/dashboard/myorders']").click();
    // await page.locator('tbody').waitFor();
    // const idOrders = await page.locator('.ng-star-inserted tbody tr th').allTextContents();
    // console.log(idOrders);
    // const orderCounts = await page.locator('.ng-star-inserted tbody tr th').count();
    // console.log(orderCounts);
    // for(let i=0;i<orderCounts;i++)
    // {
    //     const orderIdText = (await page.locator('.ng-star-inserted tbody tr th').nth(i).textContent()).trim();
    //     if(orderIdText === orderId)
    //     {
    //         console.log("Order ID found in the list.");
    //         await page.getByRole('button', { name: /View/i }).click();
    //         break;
    //     }
    // }

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");


    for (let i = 0; i < await rows.count(); ++i) {
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

});