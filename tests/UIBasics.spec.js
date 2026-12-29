
const { test , expect } = require('@playwright/test');

// 1. Basic Playwright test
test('First Playwright test', async () => {
    console.log("Just basic test");
});


// 2. Old approach - manually creating context and page
test('Second Playwright test', async ({ browser }) => {

    const context = await browser.newContext();

    const page = await context.newPage();

    await page.goto('https://www.google.com');

    await context.close();
});


// 3. New approach - using page fixture
test('Third Playwright test', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
        console.log(await page.title());
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');

    //now we are using locators to find the elements on the page and perform actions on them
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learnin'); //Learning@830$3mK2
    await page.locator('#signInBtn').click();

    //to grab text from the element on login failure
    await console.log(await page.locator("[style*='none']").textContent());
    await expect(page.locator("[style*='none']")).toContainText('Incorrect');

    await page.locator('#username').clear();
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2'); //Learning@830$3mK2
    await page.locator('#signInBtn').click();

    await console.log(await page.locator('.card-body a').first().textContent());
});



// test('Fourth Playwright test', async ({ page }) => {

//     await page.goto('https://www.pixabay.com'); 
//     console.log(await page.title());
//     await expect(page).toHaveTitle('6.4 million+ Stunning Free Images to Use Anywhere - Pixabay');
// }
// );

//page.only - it is a helper attribute to run only that test and skip all other tests in the file
// test.only('test.only Playwright test', async ({ page }) => {

//     await page.goto('https://www.pixabay.com'); 
//     console.log(await page.title());
//     await expect(page).toHaveTitle('6.4 million+ Stunning Free Images to Use Anywhere - Pixabay');
// }
// );


//Before Destructing - (fixtures)


// test('First Playwright test', async (fixtures) => 
//     {
//     await fixtures.page.goto('https://www.google.com');
// });

//After Destructing - ({page})


// test('First Playwright test', async ({ page }) =>
//      {
//     await page.goto('https://www.google.com');
// });