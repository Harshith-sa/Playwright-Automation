
const { Before, After, setDefaultTimeout, BeforeStep, AfterStep,Status } = require('@cucumber/cucumber');

const { chromium } = require('@playwright/test');
const path = require('node:path');

setDefaultTimeout(60000);

// Before Hook
Before(async function () {

    this.browser = await chromium.launch({
        headless: !process.env.CI
    });

    this.context = await this.browser.newContext();

    this.page = await this.context.newPage();

    console.log("Browser launched successfully");

});


//BeforeStep -- each step (when,then,...)
BeforeStep(async function () {

})

//AfterStep -- each step (when,then,...)
AfterStep(async function ({ result }) {

    if (result.status === 'FAILED') {

        await this.page.screenshot({ path: 'screenshot.png' });

    }

});

// After Hook
After(async function () {

    if (this.browser) {
        await this.browser.close();
        console.log("Browser closed successfully");
    }

});
