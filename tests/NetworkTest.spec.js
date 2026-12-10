const { test, expect, request } = require('@playwright/test');
const { APiUtils } = require('../utils/APiUtils')
const loginPayLoad = { userEmail: "dhananjay1.more@gmail.com", userPassword: "India@2025" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5" }] };
const fakePayLoadOrders = { data: [], message: "No Orders" }
let response;
test.beforeAll(async () => {
    //Login API
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext, loginPayLoad);
    response = await apiUtils.createOrder(orderPayLoad);
});


test('Place Order', async ({ page }) => {

    const email = "dhananjay1.more@gmail.com";
    const productName = 'ZARA COAT 3';
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);
    await page.goto("https://rahulshettyacademy.com/client");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request())
            let body = JSON.stringify(fakePayLoadOrders);
            route.fulfill(
                {
                    response,
                    body,
                }
            )
            //intercepting response - API response -> {playwright fake response }->browser->render data to front end
        }

    )


    await page.locator("button[routerlink*=myorders]").click();
    //await page.locator("tbody").waitFor();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log(await page.locator(".mt-4").textContent())


});