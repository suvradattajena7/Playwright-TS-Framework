import { test, expect, type Page, type Locator } from "@playwright/test";

test('Client App Login and Order', async ({ page }: { page: Page }) => {

    const username = 'suvradattajena7@gmail.com';
    const password = 'Suvra@123';
    const productName = 'ZARA COAT 3';
    const email = 'suvradattajena7@gmail.com';
    const products = page.locator('.card-body');

    // Login
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(username);
    await page.locator("#userPassword").fill(password);
    await page.locator('#login').click();
    await page.locator('.card-body b').first().waitFor();
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles);

    // Add Product to Cart using a more robust locator
    const productElement = products.filter({ has: page.locator('b', { hasText: productName }) });
    await productElement.locator("text= Add To Cart").click();

    // Verify Product in Cart
    await page.locator("[routerlink='/dashboard/cart']").click();
    const cartItemLocator = page.locator('h3:has-text("ZARA COAT 3")');
    await cartItemLocator.waitFor();
    expect(await cartItemLocator.isVisible()).toBeTruthy();

    // Checkout
    await page.locator('text=Checkout').click();
    await page.locator("input[placeholder='Select Country']").pressSequentially('ind', { delay: 100 });

    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const dropdownOptions = dropdown.locator("button");
    const optionsCount = await dropdownOptions.count();
    for (let i = 0; i < optionsCount; ++i) {
        const text = await dropdownOptions.nth(i).textContent();
        if (text?.trim() === 'India') {
            await dropdownOptions.nth(i).click();
            break;
        }
    }

    // Place Order
    const emailLocator = page.locator(".user__name [type='text']").first();
    await expect(emailLocator).toHaveValue(email);
    
    await page.locator("//a[normalize-space()='Place Order']").click();
    const orderConfirmationText = page.locator('.hero-primary');
    await expect(orderConfirmationText).toHaveText(' Thankyou for the order. ');

    // Get Order ID
    const orderId = (await page.locator("label.ng-star-inserted").textContent())?.trim();
    expect(orderId).not.toBeNull();
    console.log(`Order ID: ${orderId}`);

    // Verify Order in Order History
    await page.locator(".btn.btn-custom[routerlink='/dashboard/myorders']").click();
    await page.locator('tbody').waitFor();
    const rows = page.locator('tbody tr');
    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; ++i) {
        const rowLocator = rows.nth(i);
        const rowOrderId = (await rowLocator.locator('th').textContent())?.trim();
        if (rowOrderId === orderId) {
            await rowLocator.locator('button').first().click();
            break;
        }
    }

    const orderDetailsOrderId = (await page.locator(".col-text.-main").textContent())?.trim();
    expect(orderDetailsOrderId).toBe(orderId);
});