import { test, expect, type Page, type Locator } from "@playwright/test";

test('@Web Popup and frame Validation', async ({ page }: { page: Page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    // Forward/backward navigation is commented out in the original, so it remains commented here
    // await page.goto("https://www.google.com/");
    // await page.goBack();
    // await page.goForward();

    // Element visibility check
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();

    // Dialog (Popup) handling
    page.on("dialog", dialog => dialog.accept());
    await page.locator("#confirmbtn").click();

    // Hover action
    await page.locator("#mousehover").hover();

    // Frame handling
    const framePage = page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href*='lifetime-access']").first().click();
    const textCheck = await framePage.locator("div[class='text'] h2 span").textContent();
    console.log(textCheck);

});