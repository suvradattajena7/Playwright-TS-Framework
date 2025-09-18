import { Page, Locator } from '@playwright/test';

class DashboardPage {
    readonly page: Page;
    readonly products: Locator;
    readonly productsText: Locator;
    readonly cart: Locator;
    readonly orders: Locator;

    constructor(page: Page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
    }

    async searchProductAddCart(productName: string): Promise<void> {
        const productCard = this.page.locator(`.card-body:has-text("${productName}")`);
        await productCard.locator("text= Add To Cart").click();
    }

    async navigateToOrders(): Promise<void> {
        await this.orders.click();
    }

    async navigateToCart(): Promise<void> {
        await this.cart.click();
    }
}

export default DashboardPage;