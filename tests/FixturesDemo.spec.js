const { expect } = require('@playwright/test');
const { customtest } = require('../utils/Fixtures.js');

customtest('custom fixtures', async ({ authenticatedPage, createorder, testData }) => {

    // Open My Orders page
    await authenticatedPage.locator("button[routerlink*='myorders']").click();

    await authenticatedPage.locator("tbody").waitFor();

    // Verify API-created order in UI
    await expect(
        authenticatedPage.getByText(createorder.orderId)
    ).toBeVisible();

    console.log(testData.productName);
    
});
