import { test, expect, type Page } from "@playwright/test";

// test.describe.configure({mode:'parallel'});
// test.describe.configure({mode:'serial'});

test("Screenshot & Visual comparision", async ({ page }: { page: Page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator('#displayed-text').screenshot({ path: 'screenshots/partialScreenshot.png' });
    await page.locator("#hide-textbox").click();
    await page.screenshot({ path: 'screenshots/screenshot.png' });
    await expect(page.locator("#displayed-text")).toBeHidden();
});

test('visual', async ({ page }: { page: Page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
});