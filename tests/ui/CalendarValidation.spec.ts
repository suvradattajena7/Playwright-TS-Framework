import { test, expect, type Page, type Locator } from "@playwright/test";

test("Calendar validation", async ({ page }: { page: Page }) => {
    const month = "7";
    const date = "28";
    const year = "2025";
    const expectedList = [month, date, year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator("rect[fill='none']").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(month) - 1).click();
    await page.locator(`//abbr[text()='${date}']`).click();
    
    // Get all input elements as a list of locators
    const inputs: Locator = page.locator(".react-date-picker__inputGroup input");
    const count = await inputs.count(); // Use count() to get the number of elements

    // Loop through each locator and validate its value
    for (let index = 0; index < count; ++index) {
        const value = await inputs.nth(index).getAttribute("value");
        console.log(value);
        expect(value).toEqual(expectedList[index]);
    }
});