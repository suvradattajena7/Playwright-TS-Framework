import { expect, type Locator, type Page } from '@playwright/test';

class CartPage {
    readonly page: Page;
    readonly cartProducts: Locator;
    readonly productsText: Locator;
    readonly cart: Locator;
    readonly orders: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartProducts = page.locator('div li').first();
        this.productsText = page.locator('.card-body b');
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
        this.checkoutButton = page.locator("text=Checkout");
    }

    async verifyProductIsDisplayed(productName: string): Promise<void> {
        await this.cartProducts.waitFor();
        const productLocator = this.getProductLocator(productName);
        const bool = await productLocator.isVisible();
        expect(bool).toBeTruthy();
    }

    async checkout(): Promise<void> {
        await this.checkoutButton.click();
    }

    getProductLocator(productName: string): Locator {
        return this.page.locator(`h3:has-text('${productName}')`);
    }
}

export default CartPage;