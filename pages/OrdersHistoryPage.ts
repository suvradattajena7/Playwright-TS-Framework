import { Page, Locator } from '@playwright/test';

class OrdersHistoryPage {
    readonly page: Page;
    readonly ordersTable: Locator;
    readonly rows: Locator;
    readonly orderdIdDetails: Locator;

    constructor(page: Page) {
        this.page = page;
        this.ordersTable = page.locator("tbody");
        this.rows = page.locator("tbody tr");
        this.orderdIdDetails = page.locator(".col-text");
    }

    async searchOrderAndSelect(orderId: string): Promise<void> {
        await this.ordersTable.waitFor();
        const rowCount = await this.rows.count();

        for (let i = 0; i < rowCount; i++) {
            const rowLocator = this.rows.nth(i);
            const rowOrderId = await rowLocator.locator("th").textContent();

            if (rowOrderId && orderId.includes(rowOrderId.trim())) {
                await rowLocator.locator("button").first().click();
                break;
            }
        }
    }

    async getOrderId(): Promise<string | null> {
        return await this.orderdIdDetails.textContent();
    }
}

export default OrdersHistoryPage;