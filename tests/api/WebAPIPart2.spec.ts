import { test, expect, type Browser, type Page, type BrowserContext } from "@playwright/test";

let webContext: BrowserContext;

test.beforeAll(async ({ browser }: { browser: Browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = 'suvradattajena7@gmail.com';
    const password = 'Suvra@123';

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(username);
    await page.locator("#userPassword").fill(password);
    await page.locator('#login').click();
    await page.locator('.card-body b').first().waitFor();

    await context.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' });
});

test.describe('E-commerce End-to-End Test Suite', () => {

    test('Client App Login and Order', async () => {
        const productName = 'ZARA COAT 3';
        const email = 'suvradattajena7@gmail.com';
        const page = await webContext.newPage();
        await page.goto("https://rahulshettyacademy.com/client");

        // Add Product to Cart
        const products = page.locator('.card-body');
        const count = await products.count();
        for (let i = 0; i < count; ++i) {
            const productElement = products.nth(i);
            // Await the promise to get the string value
            const productText = await productElement.locator('b').textContent();
            // Check if the text exists and then trim it for comparison
            if (productText !== null && productText.trim() === productName) {
                await productElement.locator("text= Add To Cart").click();
                break;
            }
        }

        // Verify Product in Cart
        await page.locator("[routerlink='/dashboard/cart']").click();
        const cartItemLocator = page.locator('h3:has-text("ZARA COAT 3")');
        await cartItemLocator.waitFor();
        await expect(cartItemLocator).toBeVisible();

        // Checkout
        await page.locator('text=Checkout').click();
        const countryInput = page.locator("input[placeholder='Select Country']");
        await countryInput.pressSequentially('ind');

        const dropdown = page.locator(".ta-results");
        await dropdown.waitFor();
        const options = dropdown.locator("button");
        const optionsCount = await options.count();
        for (let i = 0; i < optionsCount; ++i) {
            const text = await options.nth(i).textContent();
            if (text?.trim() === 'India') {
                await options.nth(i).click();
                break;
            }
        }

        // Place Order
        await expect(page.locator("label.ng-star-inserted")).toHaveText(email);
        await page.locator("//a[normalize-space()='Place Order']").click();
        const orderConfirmationText = page.locator('.hero-primary');
        await expect(orderConfirmationText).toHaveText(' Thankyou for the order. ');

        // Verify Order in Orders History
        const orderId = (await page.locator("label.ng-star-inserted").textContent())?.trim();
        expect(orderId).not.toBeNull();
        console.log(`Order ID: ${orderId}`);

        await page.locator(".btn.btn-custom[routerlink='/dashboard/myorders']").click();
        await page.locator('tbody').waitFor();
        const rows = page.locator('tbody tr');
        const rowCount = await rows.count();
        for (let i = 0; i < rowCount; ++i) {
            const rowLocator = rows.nth(i);
            // Await the promise to get the string value
            const rowOrderId = await rowLocator.locator('th').textContent();
            // Check if the value is not null and then trim it
            if (rowOrderId !== null && rowOrderId.trim() === orderId) {
                await rowLocator.locator('button').first().click();
                break;
            }
        }
        
        const orderDetailsOrderId = (await page.locator(".col-text.-main").textContent())?.trim();
        expect(orderDetailsOrderId).toBe(orderId);
    });

    test('Test Case 2: Validate only titles', async () => {
        const page = await webContext.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        const titles = await page.locator('.card-body b').allTextContents();
        console.log(titles);
    });

});