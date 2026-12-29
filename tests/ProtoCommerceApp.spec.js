const {test, expect} = require('@playwright/test');

test('PrortoCommerceApp', async ({page}) => {
    //to set the timeout for global expect(assertions) time out
    // const slowexpect = expect.configure({timeout: 10000});

    //to set time out in test level - it is applicable for all the steps in this test
    // test.setTimeout(30000);

    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByLabel('Check me out if you Love IceCreams!').check();
    await page.getByLabel('Employed').check();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').fill('Harshi@123');
    await page.getByRole('button', {name:"Submit"}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

    //step level timeout - it is applicable only for this step
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 5000});
   
    await page.getByRole('link',{name:"shop"}).click();
    await page.locator('app-card').filter({hasText:"Nokia Edge"}).getByRole('button',{name: "Add "}).click();
});