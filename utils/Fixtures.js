
const base = require('@playwright/test');

const loginPayload = {
    userEmail: 'harshi123@gmail.com',
    userPassword: 'Harshi@123'
};

const orderPayload = {
    orders: [
        {
            country: "Cuba",
            productOrderedId: "6960eae1c941646b7a8b3ed3"
        }
    ]
};

exports.customtest = base.test.extend({

    authenticatedPage: async ({ browser }, use) => {

        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
        await page.locator('#userEmail').fill('harshi123@gmail.com');
        await page.locator('#userPassword').fill('Harshi@123');
        await page.locator('#login').click();
        await page.waitForLoadState('networkidle');

        await use(page);

        //tear down
        await context.close();
    },

    createorder: async ({ request }, use) => {

        // Login API
        const loginResponse = await request.post(
            'https://rahulshettyacademy.com/api/ecom/auth/login',
            {
                data: loginPayload
            }
        );

        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;

        console.log("Token:", token);

        // Create order API
        const orderResponse = await request.post(
            'https://rahulshettyacademy.com/api/ecom/order/create-order',
            {
                data: orderPayload,
                headers: {
                    'Authorization': token,
                    'Content-Type': 'application/json'
                }
            }
        );

        const orderResponseJson = await orderResponse.json();

        console.log(orderResponseJson);

        // Extract order ID
        const orderId = orderResponseJson.orders[0];

        console.log("Created Order ID:", orderId);

        await use({ token, orderId });
        
        //teardown 
     
    },

    testData : {
            productName : 'zara-coat 2',
            uEmail : 'harshi123@gmail.com',
            uPassword : 'Harshi@123'
    }
});
