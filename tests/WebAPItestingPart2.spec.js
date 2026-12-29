const { test, expect } = require('@playwright/test');
let webContext;

//creating .json file - where it stores all the required data for all the test cases(session/local storage data,....)
test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill('harshi123@gmail.com');
    await page.locator('#userPassword').fill('Harshi@123');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');

    //creating state.json to store data of local/session storage in seperate file 
    await context.storageState({ path: 'state.json' });
    
    //creating new Context(isolated session) and in that recieving the state.json file data for further process(tests)
    webContext = await browser.newContext({ storageState: 'state.json' });

})


test('Ekart application test', async () => {
    const eMail = 'harshi123@gmail.com';

    const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    const products = page.locator('.card-body');
    const productName = "ADIDAS ORIGINAL";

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