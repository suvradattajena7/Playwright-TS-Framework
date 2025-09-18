import { test, expect, request, type APIRequestContext } from "@playwright/test";
import APIUtils from "../../utils/APIUtils";

const loginPayload = { userEmail: "suvradattajena7@gmail.com", userPassword: "Suvra@123" };
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "67a8df1ac0d3e6622a297ccb" }] };

// Define a type for the response object to ensure type safety
type ApiResponse = {
    token: string;
    orderId: string;
};

// Use test.describe to group related tests
test.describe("Order Placement API and UI tests", () => {
    let apiResponse: ApiResponse;
    let apiContext: APIRequestContext;

    test.beforeAll(async () => {
        apiContext = await request.newContext();
        const apiUtils = new APIUtils(apiContext, loginPayload);
        const responseData = await apiUtils.createOrder(orderPayload);
        apiResponse = responseData; // Assign the response to the typed variable
    });

    test.afterAll(async () => {
        await apiContext.dispose();
    });

    test('Place the Order', async ({ page }) => {
        // Add a type assertion for the token value passed to addInitScript
        await page.addInitScript(value => {
            window.localStorage.setItem('token', value as string);
        }, apiResponse.token);

        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator(".btn.btn-custom[routerlink='/dashboard/myorders']").click();
        
        const ordersTable = page.locator('tbody');
        await ordersTable.waitFor();

        const rows = page.locator('tbody tr');
        const rowCount = await rows.count();

        // Use a for loop that's robust to potential null values
        for (let i = 0; i < rowCount; i++) {
            const rowLocator = rows.nth(i);
            const rowOrderId = await rowLocator.locator('th').textContent();
            
            // Add a null check for rowOrderId and trim whitespace
            if (rowOrderId && apiResponse.orderId.includes(rowOrderId.trim())) {
                await rowLocator.locator('button').first().click();
                break;
            }
        }

        const orderDetailsOrderId = await page.locator(".col-text.-main").textContent();
        
        // Assertions are more robust with optional chaining and null checks
        expect(orderDetailsOrderId?.trim()).toBe(apiResponse.orderId);
    });
});