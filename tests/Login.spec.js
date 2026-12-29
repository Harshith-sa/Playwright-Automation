const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../PageObjects/LoginPage');
const {DashBoard} = require('../PageObjects/DashBoard');
const {CheckOut} = require('../PageObjects/CheckOut');
const{MyOrders} = require('../PageObjects/MyOrders');


//first converting the Json to string then to javascript object
//! JSON -> string -> Js object
const dataset = JSON.parse(JSON.stringify(require('../utils/PLaceholderTestData.json')));

for(const data of dataset)
{
test(`Ekart application test for ${data.productName}`, async ({ page }) => {

    test.setTimeout(60000);
    
    //!testdata is coming from Placeholdertestdata.Json //? under utils package
    // const products = 
    // const productName = "ADIDAS ORIGINAL";
    // const rmail = "harshi123@gmail.com";
    // const password = "Harshi@123";

    const loginpage = new LoginPage(page);

    await loginpage.goto();

    await loginpage.validLogin(data.rmail, data.password);

    const dashboard = new DashBoard(page);
    await dashboard.SearchProductAndaddToCart(data.productName);

    await dashboard.navigateToCart();

    const checkout = new CheckOut(page);

    await checkout.checkoutprocess();

    await checkout.fieldsFeedingtoPlaceOrder();

    await checkout.clickingPlaceOrder(data.rmail);

   const my = new MyOrders(page);
    await my.getmyOrdersInfo();
    await my.navigateToMyorders();

});
}

