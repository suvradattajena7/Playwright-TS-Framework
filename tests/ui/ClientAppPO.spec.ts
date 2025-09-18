import { test, expect } from '@playwright/test';
import { customtest } from '../../fixtures/test-base';
import POManager from '../../pages/POManager';
import { users as dataset, UserData as TestData } from '../../fixtures/placeorderTestData';


// 🔁 Data-driven tests
for (const data of dataset) {
    test(`@Web Client App login for ${data.productName}`, async ({ page }) => {
        const poManager = new POManager(page);

        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(data.username, data.password);

        const dashboardPage = poManager.getDashboardPage();
        await dashboardPage.searchProductAddCart(data.productName);
        await dashboardPage.navigateToCart();

        const cartPage = poManager.getCartPage();
        await cartPage.verifyProductIsDisplayed(data.productName);
        await cartPage.checkout();

        const ordersReviewPage = poManager.getOrdersReviewPage();
        await ordersReviewPage.searchCountryAndSelect('ind', 'India');
        const orderId = await ordersReviewPage.submitAndGetOrderId();
        console.log(`Order ID: ${orderId}`);

        await dashboardPage.navigateToOrders();

        const ordersHistoryPage = poManager.getOrdersHistoryPage();
        await ordersHistoryPage.searchOrderAndSelect(orderId);
        const actualOrderId = await ordersHistoryPage.getOrderId();
        
        // Assert the order IDs are equal after trimming any whitespace
        expect(actualOrderId?.trim()).toBe(orderId?.replace(/\|/g, '').trim());
    });
}

// 🧪 Single custom test with test fixture
customtest(`@web Client App login`, async ({ page, testDataForOrder }) => {
    const poManager = new POManager(page);

    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);

    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.checkout();
});