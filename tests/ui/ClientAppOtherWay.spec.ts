import { test, expect, type Page } from "@playwright/test";

test('Client App Login', async ({ page }: { page: Page }) => {

    const username = 'suvradattajena7@gmail.com';
    const password = 'Suvra@123';
    const productName = 'ZARA COAT 3';
    
    // Login
    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill(username);
    await page.getByPlaceholder("enter your passsword").fill(password);
    await page.getByRole("button", { name: "Login" }).click();
    await page.locator('.card-body b').first().waitFor();

    // Add to Cart
    await page.locator(".card-body").filter({ hasText: productName }).getByRole("button", { name: "Add To Cart" }).click();

    // Navigate to Cart
    await page.getByRole("listitem").getByRole("button", { name: "Cart" }).click();
    await page.locator('.cart li').first().waitFor();
    await expect(page.getByText(productName)).toBeVisible();

    // Checkout
    await page.getByRole("button", { name: "Checkout" }).click();
    await page.getByPlaceholder('Select Country').pressSequentially('ind', { delay: 100 });

    // Select Country
    await page.getByRole("button", { name: "India" }).nth(1).click();
    
    // Place Order
    await page.getByText("Place Order").click();
    await expect(page.getByText("Thankyou for the order")).toBeVisible();
});