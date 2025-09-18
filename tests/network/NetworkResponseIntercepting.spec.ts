import { test, request, type APIRequestContext, type Page } from '@playwright/test';
import APiUtils from '../../utils/APIUtils';

const loginPayLoad = { userEmail: "suvradattajena7@gmail.com", userPassword: "Suvra@123" };
const orderPayLoad = { orders: [{ country: "India", productOrderedId: "67a8dde5c0d3e6622a297cc8" }] };
const fakePayload = { data: [], message: "No Orders" };

// Define a type for the response object
type ApiResponse = {
    token: string;
    orderId: string;
};

let apiResponse: ApiResponse;

test.beforeAll(async () => {
    const apiContext: APIRequestContext = await request.newContext({ ignoreHTTPSErrors: true });
    const apiUtils = new APiUtils(apiContext, loginPayLoad);
    const responseData = await apiUtils.createOrder(orderPayLoad);
    apiResponse = responseData;
});

// create order is success
test('@API Place the order', async ({ page }: { page: Page }) => {
    await page.addInitScript(value => {
        // Use type assertion for 'value' to satisfy TypeScript
        window.localStorage.setItem('token', value as string);
    }, apiResponse.token);

    await page.goto("https://rahulshettyacademy.com/client");

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            // Note: Await the fetch call to ensure it completes before using the response
            const response = await page.request.fetch(route.request());
            const body = JSON.stringify(fakePayload);
            route.fulfill({
                response,
                body
            });
        }
    );

    await page.locator(".btn.btn-custom[routerlink='/dashboard/myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");

    const textContent = await page.locator(".mt-4").textContent();
    console.log(textContent);
});