import {test,expect,request} from '@playwright/test';
import { APIUtils_new } from '../utils/APIUtils_new';
//const { APiUtils } = require('../utils/APiUtils')
const loginPayLoad = { userEmail: "dhananjay1.more@gmail.com", userPassword: "India@2025" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5" }] };
const fakePayLoadOrders = { data: [], message: "No Orders" }
let response:any;
test.beforeAll(async () => {
    //Login API
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils_new(apiContext, loginPayLoad);
    response = await apiUtils.createOrder(orderPayLoad);
});


test('Place Order', async ({ page }) => {

    const email = "dhananjay1.more@gmail.com";
    const productName = 'ZARA COAT 3';
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);
    await page.goto("https://rahulshettyacademy.com/client");
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/68ecf039f669d6cb0a102b95',
        async route=>{
            const response:any =await page.request.fetch(route.request());
            let body:any=JSON.stringify(fakePayLoadOrders);
            await route.fulfill(
                {
                    response,
                    body
                }
            )

        }
    )


    await page.locator("button[routerlink*=myorders]").click();
    //await page.pause();
    //await page.locator("tbody").waitFor();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log(await page.locator(".mt-4").textContent())


});