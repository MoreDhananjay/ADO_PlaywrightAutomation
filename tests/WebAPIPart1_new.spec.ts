import { test, expect, request } from '@playwright/test'
import { APIUtils_new } from '../utils/APIUtils_new'
const loginPayload = { userEmail: "dhananjay1.more@gmail.com", userPassword: "India@2025" }
const orderPayload = { orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }] }
let response:any;
test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils_new(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);


})

test.skip('Web API Part1', async ({ page }) => {
    //skipped this script in dhananjay_fixes2 branch
    console.log("Token is captured successfully")
    page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, response.token)


    const email = "dhananjay1.more@gmail.com";
    const productName = 'ZARA COAT 3';
    const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");

    await page.locator("button[routerlink*=myorders]").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
    const rowsCount = await rows.count();
    for (let i = 0; i < rowsCount; i++) {
        const rowOrderID: any = await rows.nth(i).locator("th").textContent();
        if (response.orderID?.includes(rowOrderID)) {
            await rows.nth(i).locator("button.btn-primary").first().click();
            break;
        }
    }
    const orderIDDetails: any = await page.locator("div.col-text").textContent();
    await page.pause();
    expect(response.orderID?.includes(orderIDDetails)).toBeTruthy();


});