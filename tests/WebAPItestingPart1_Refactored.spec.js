const { test, expect, request } = require('@playwright/test');
const { customtest } = require('../utils/Fixtures');


customtest('Ekart application test', async ({ page, createorder }) => {

    //to set token and its value to session/local storage(to check in dev tool -> application -> local storage)
    //addInitScript() - is used to pass java script code 
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, createorder.token);

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
   
    await page.locator('tbody tr').filter({ hasText: createorder.orderId })
        .getByRole('button', { name: 'View' }).click();

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(createorder.orderId.includes(orderIdDetails)).toBeTruthy();

});