import { test, expect, type Page } from "@playwright/test";

test('Playwright Special Locators', async ({ page }: { page: Page }) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("passward");
    await page.getByRole("button", { name: 'Submit' }).click();
    
    // Using `toHaveText` for a more explicit assertion
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
    
    await page.getByRole("link", { name: 'Shop' }).click();
    await page.locator("app-card").filter({ hasText: "Nokia Edge" }).getByRole("button").click();
});