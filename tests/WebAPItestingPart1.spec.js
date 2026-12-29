const { test, expect, request } = require('@playwright/test');

const loginPayload = {
    userEmail: 'harshi123@gmail.com',
    userPassword: 'Harshi@123'
};

const orderPayload = {
    orders:
        [{
            country: "Cuba",
            productOrderedId: "6960eae1c941646b7a8b3ed3"
        }]
};

let token;
let orderId;

//beforeAll() - this block will execute before execution of all test cases 
//ex - beforeAll() -> test1 -> test2 -> test3 -> ...

//beforeEach() - this block will execute before each test executes
//ex - beforeEach() -> test1 -> beforeEach() -> test2 -> beforeEach() -> test3

//? Login page
test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data: loginPayload
        }
    )
    expect((await loginResponse).ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);


    //? create order API

    // Create order API
    const orderresponse = await apiContext.post(
        'https://rahulshettyacademy.com/api/ecom/order/create-order',
        {
            data: orderPayload,
            headers: {
                'Authorization': token,
                'Content-Type': 'application/json'
            }
        }
    );

    // Check API response
    expect(orderresponse.ok()).toBeTruthy();

    // Convert response into JSON
    const orderresponseJson = await orderresponse.json();

    console.log(orderresponseJson);

    // Extract order ID
    orderId = orderresponseJson.orders[0];

    console.log("Created Order ID:", orderId);

});


test('Ekart application test', async ({ page }) => {

    //to set token and its value to session/local storage(to check in dev tool -> application -> local storage)
    //addInitScript() - is used to pass java script code 
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);


    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    // await page.locator('#userEmail').fill(eMail);
    // await page.locator('#userPassword').fill('Harshi@123');
    // await page.locator('#login').click();
    // await page.waitForLoadState('networkidle');

    const eMail = 'harshi123@gmail.com';
    const products = page.locator('.card-body');
    const productName = "ADIDAS ORIGINAL";
    await page.locator('.card-body').first().waitFor();
    // console.log(await page.locator('.card-body b').allTextContents());

    // const count = await products.count();

    // for (let i = 0; i < count; i++) {

    //     if (await products.nth(i).locator('b').textContent() == productName) {

    //         console.log("Condition satisfied and product name is matching!!!");

    //         //in playwright, we can use the locator by thier text content to the click button
    //         await products.nth(i).locator('text= Add To Cart').click();

    //         break;
    //     }
    // }

    // await page.locator('[routerlink*="cart"]').click();
    // await page.locator('div li').first().waitFor();
    // const bool = await page.locator('h3:has-text("ADIDAS ORIGINAL")').isVisible();
    // expect(bool).toBeTruthy();

    // await page.locator("text=Checkout").click();

    // await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 })
    // const dropdown = page.locator(".ta-results");
    // await dropdown.waitFor();
    // const optionsCount = await dropdown.locator("button").count();
    // for (let i = 0; i < optionsCount; ++i) {
    //     const text = await dropdown.locator("button").nth(i).textContent();
    //     if (text === " India") //(text.trim() === "India") 
    //     {
    //         await dropdown.locator("button").nth(i).click();
    //         break;
    //     }
    // }

    // await expect(page.locator('.user__name  label[type="text"]')).toHaveText(eMail);
    // await page.locator('.action__submit ').click();
    // await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');

    // const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    // console.log(orderId);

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