import { test, expect } from "@playwright/test";

test("@SQT Security Test scenario: request intercept", async ({ page }) => {
  // Login and reach orders page
  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill("suvradattajena7@gmail.com");
  await page.locator("#userPassword").fill("Suvra@123");
  await page.locator("[value='Login']").click();
  await page.locator(".card-body b").first().waitFor();

  await page.locator("button[routerlink*='myorders']").click();

  // Intercept and modify the request URL
  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    (route) => {
      route.continue({
        url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=12345fc26f585eb60d6315h7",
      });
    }
  );

  await page.locator("button:has-text('view')").first().click();

  // Assertion to verify the security message
  await expect(page.locator(".blink_me").first()).toHaveText("You are not authorize to view this order");
});