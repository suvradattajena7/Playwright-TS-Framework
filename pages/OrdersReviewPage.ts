import { expect, type Page, type Locator } from "@playwright/test";

class OrdersReviewPage {
    readonly page: Page;
    readonly country: Locator;
    readonly dropdown: Locator;
    readonly emailId: Locator;
    readonly submit: Locator;
    readonly orderConfirmationText: Locator;
    readonly orderId: Locator;

    constructor(page: Page) {
        this.page = page;
        this.country = page.locator("[placeholder*='Country']");
        this.dropdown = page.locator(".ta-results");
        this.emailId = page.locator(".user__name [type='text']").first();
        this.submit = page.locator(".action__submit");
        this.orderConfirmationText = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    }

    async searchCountryAndSelect(countryCode: string, countryName: string): Promise<void> {
        await this.country.pressSequentially(countryCode);
        await this.dropdown.waitFor();
        const options = this.dropdown.locator("button");
        const optionsCount = await options.count();
        
        for (let i = 0; i < optionsCount; i++) {
            const text = await options.nth(i).textContent();
            if (text && text.trim() === countryName) {
                await options.nth(i).click();
                break;
            }
        }
    }

    async verifyEmailId(username: string): Promise<void> {
        await expect(this.emailId).toHaveText(username);
    }

    async submitAndGetOrderId(): Promise<string> {
        await this.submit.click();
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
        
        const orderIdText = await this.orderId.textContent();
        if (orderIdText === null) {
            throw new Error("Order ID not found.");
        }
        return orderIdText;
    }
}

export default OrdersReviewPage;