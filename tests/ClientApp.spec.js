const { test, expect } = require('@playwright/test');

test('Ekart application test', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill('harshi123@gmail.com');
    await page.locator('#userPassword').fill('Harshi@123');
    await page.locator('#login').click();

    //to get the text of all the elements in the list of elements
    await page.waitForLoadState('networkidle');
    console.log(await page.locator(".card-body").allTextContents());

    //to get the text of the first element in the list of elements
    console.log(await page.locator(".card-body").first().textContent());
})

test('Dropdown Playwright test', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');

    //now we are using locators to find the elements on the page and perform actions on them
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learnin'); //Learning@830$3mK2
    // await page.locator('#signInBtn').click();

    await page.locator('.checkmark').nth(1).check();
    await page.locator('#okayBtn').click();
    //to check with assertion
    console.log(await page.locator('.checkmark').nth(1).isChecked());
    await expect(page.locator('.checkmark').nth(1)).toBeChecked();

    //to select the checkbox and verify with assertion
    await page.locator('#terms').check();
    console.log(await page.locator('#terms').isChecked());

    await expect(page.locator('#terms')).toBeChecked();

    await page.locator('select.form-control').selectOption('teach');

    const documentLink = await page.locator('.blinkingText[href="https://rahulshettyacademy.com/documents-request"]');
    
    await expect(documentLink).toHaveAttribute('class', 'blinkingText');

    console.log("the class='blinkingText' is present ")

    //await page.pause();
});

test('child window playwright test', async ({ browser }) =>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learnin');
    const documentLink = await page.locator('.blinkingText[href="https://rahulshettyacademy.com/documents-request"]');

    //to open new tab(page)
    const [childpage] =  await Promise.all([
      context.waitForEvent('page'),
        documentLink.click()  
    ])

    console.log(await childpage.locator('.red').textContent());
    const text = await childpage.locator('.red').textContent();
    const arraytext = text.split('@');
    const rEmail = arraytext[1].split('.com')[0];
    console.log(rEmail);
    //await page.pause();
    await page.locator('#username').fill(rEmail);
    console.log(await page.locator('#username').inputValue());
 })

 