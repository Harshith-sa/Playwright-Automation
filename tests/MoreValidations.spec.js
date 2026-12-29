const {test , expect} = require('@playwright/test');

test('pop up validations' , async ({page}) =>{
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
//    await page.goto("https://www.google.com");
//    await page.goBack();
//    await page.goForward();

// by default it is visble and we are clicking hide and making it hidden
   await expect(page.locator('#displayed-text')).toBeVisible();
   await page.locator('#hide-textbox').click();
   await expect(page.locator('#displayed-text')).toBeHidden();

   //by clicking button we are making it visible again
   await page.locator('#show-textbox').click();
   await expect(page.locator('#displayed-text')).toBeVisible();

   //to handle pop-ups
//    await page.pause();
   page.on('dialog', async dialog =>{
    await dialog.accept();
   }
   )
    await page.locator('#confirmbtn').click();

    //to handle mousehover we use - .hover()
    await page.locator('#mousehover').hover();

    //to handle iframe 
    const framepage = page.frameLocator('#courses-iframe');

    await framepage.locator("li a[href*='lifetime-access']:visible").click();

    const textcontent =  await framepage.locator('.text h2').textContent();

    console.log(textcontent.split(" ")[1]);

});
//small changes made!!!!

// test('screenshot and visual comparision' , async ({page})=>
// {
//    await page.goto('https://google.com');
//    // await expect(page.locator('#displayed-text')).toBeVisible();
//    expect(await page.screenshot()).toMatchSnapshot('landing.png');

// })