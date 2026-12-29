
import { test } from '@playwright/test';

// Import Page Object Model classes
import { LoginPage } from '../PageObjectsForTS/PageObjectForTS/LoginPage';
import { DashBoard } from '../PageObjectsForTS/PageObjectForTS/DashBoard';
import { CheckOut } from '../PageObjectsForTS/PageObjectForTS/CheckOut';
import { MyOrders } from '../PageObjectsForTS/PageObjectForTS/MyOrders';

// Define the structure of test data
type TestData = {
    productName: string;
    rmail: string;
    password: string;
};

// Load test data from JSON
const dataset: TestData[] = require('../utils/PLaceholderTestData.json');

// Create separate tests for each dataset entry
for (const data of dataset) {

    test(`Ekart application test for ${data.productName}`, async ({ page }) => {

        test.setTimeout(60000);

        // Step 1: Login
        const loginpage = new LoginPage(page);
        await loginpage.goto();
        await loginpage.validLogin(data.rmail, data.password);

        // Step 2: Search product and add to cart
        const dashboard = new DashBoard(page);
        await dashboard.SearchProductAndaddToCart(data.productName);

        // Step 3: Navigate to cart
        await dashboard.navigateToCart();

        // Step 4: Checkout
        const checkout = new CheckOut(page);
        await checkout.checkoutprocess();
        await checkout.fieldsFeedingtoPlaceOrder();
        await checkout.clickingPlaceOrder(data.rmail);

        // Step 5: Get order information
        const my = new MyOrders(page);
        await my.getmyOrdersInfo();
        await my.navigateToMyorders();

    });
}
