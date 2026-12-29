const { test, expect } = require('@playwright/test');




test('Ekart App test Other way', async ({ page }) => {
    //js file- Login js, DashboardPage
    const email = 'harshi123@gmail.com';
    const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Harshi@123");
    await page.getByRole('button', { name: "Login" }).click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    await page.locator(".card-body").filter({ hasText: "ZARA COAT 3" })
        .getByRole("button", { name: "Add to Cart" }).click();

    await page.getByRole("listitem").getByRole('button', { name: "Cart" }).click();

    //await page.pause();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();

    await page.getByRole("button", { name: "Checkout" }).click();

    await page.getByPlaceholder("Select Country").pressSequentially("ind");

    await page.getByRole("button", { name: "India" }).nth(1).click();
    await page.getByText("PLACE ORDER").click();

    await expect(page.getByText("Thankyou for the order.")).toBeVisible();

    // const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    // console.log(orderId)


// Step 1: Extract Order ID from confirmation page
const orderIdRaw = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();

const orderId = orderIdRaw.replace(/\|/g, '').trim();

console.log("Clean Order ID:", orderId);

// Step 2: Navigate to Orders page
await page.getByRole('button', { name: 'ORDERS' }).click();

await page.locator("tbody").waitFor();

// Step 3: Find the matching order row
const orderRow = page.locator("tbody tr")
    .filter({ hasText: orderId });

await expect(orderRow).toHaveCount(1);

// Step 4: Click View button
const viewButton = orderRow.getByRole("button", { name: "View" });

await viewButton.click();

});