
import { Page, Locator, expect } from '@playwright/test';

export class MyOrders {

    page: Page;
    myOrdersBtn: Locator;
    orderId: string | null = null;
    rows: Locator;
    orderDetails: Locator;

    constructor(page: Page) {

        this.page = page;
        this.myOrdersBtn = page.locator("button[routerlink*='myorders']");
        this.rows = page.locator("tbody tr");
        this.orderDetails = page.locator(".col-text");

    }

    async getmyOrdersInfo() {

        // Capture the generated order ID
        const generatedOrderId = await this.page
            .locator('.em-spacer-1 .ng-star-inserted')
            .textContent();

        if (!generatedOrderId) {
            throw new Error("Order ID was not generated!");
        }

        this.orderId = generatedOrderId.trim();

        console.log("Generated Order ID:", this.orderId);

        // Validate order confirmation
        await expect(this.page.locator('.hero-primary'))
            .toHaveText(' Thankyou for the order. ');

    }

    async navigateToMyorders() {

        await expect(this.myOrdersBtn).toBeVisible();
        await expect(this.myOrdersBtn).toBeEnabled();

        // Wait for the payment overlay to disappear
        await expect(this.page.locator('.payment')).toBeHidden();

        // Click My Orders
        await this.myOrdersBtn.click();

        // Wait until order rows are visible
        await expect(this.rows.first()).toBeVisible();

        const rowCount = await this.rows.count();

        let orderFound = false;

        // Find matching order ID
        for (let i = 0; i < rowCount; i++) {

            const rowOrderId = await this.rows
                .nth(i)
                .locator("th")
                .textContent();

            if (
                this.orderId &&
                rowOrderId &&
                this.orderId.includes(rowOrderId.trim())
            ) {

                console.log(
                    "Matching Order Found:",
                    rowOrderId.trim()
                );

                // Click View button
                await this.rows.nth(i)
                    .getByRole('button', { name: 'View' })
                    .click();

                orderFound = true;

                break;
            }
        }

        // Fail if order is not found
        expect(orderFound).toBeTruthy();

        // Validate order details page
        await expect(this.orderDetails).toBeVisible();

        const orderIdDetails = await this.orderDetails.textContent();

        expect(
            this.orderId &&
            orderIdDetails &&
            this.orderId.includes(orderIdDetails.trim())
        ).toBeTruthy();

        console.log("Order ID successfully validated!");

    }
}
