
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const { LoginPage } = require('../../PageObjects/LoginPage');
const { DashBoard } = require('../../PageObjects/DashBoard');
const { CheckOut } = require('../../PageObjects/CheckOut');
const { MyOrders } = require('../../PageObjects/MyOrders');


// STEP 1: Login

Given('User login to app with {string} and {string}', async function (username, password) {

    this.loginpage = new LoginPage(this.page);

    await this.loginpage.goto();

    await this.loginpage.validLogin(username, password);

});


// STEP 2: Search product and add to cart

When('Add product {string} to the cart', async function (productName) {

    this.dashboard = new DashBoard(this.page);

    await this.dashboard.SearchProductAndaddToCart(productName);

    await this.dashboard.navigateToCart();

});


// STEP 3: Verify product in cart

Then('verify {string} is added and displayed in the cart', async function (productName) {

    this.checkout = new CheckOut(this.page);

    await this.checkout.checkoutprocess();

});


// STEP 4: Enter details and place order

When('Enter valid details and place the order for {string}', async function (email) {

    await this.checkout.fieldsFeedingtoPlaceOrder();

    await this.checkout.clickingPlaceOrder(email);

});


// STEP 5: Verify order history

Then('Verify order placed in the order history page', async function () {

    this.my = new MyOrders(this.page);

    await this.my.getmyOrdersInfo();

    await this.my.navigateToMyorders();

});

// ERROR VALIDATIONS

When('User login to app2 with {string} and {string}', async function (username, password) {

    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    await this.page.locator('#username').fill(username);

    await this.page.locator('#password').fill(password);

    await this.page.locator('#signInBtn').click();

});

Then('verify the error message is visible', async function () {

    const errorMessage = this.page.locator('.alert-danger');

    await expect(errorMessage).toBeVisible();

    await expect(errorMessage).toContainText('Incorrect');

    console.log(await errorMessage.textContent());

});