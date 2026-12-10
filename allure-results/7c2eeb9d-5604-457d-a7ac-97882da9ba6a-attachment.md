# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: WebAPIPart1.spec.js >> @API Place Order
- Location: tests\WebAPIPart1.spec.js:15:1

# Error details

```
"beforeAll" hook timeout of 40000ms exceeded.
```

# Test source

```ts
  1  | const {test,expect,request} =require('@playwright/test');
  2  | const {APiUtils}=require('../utils/APiUtils')
  3  | const loginPayLoad= {userEmail: "dhananjay1.more@gmail.com", userPassword: "India@2025"};
  4  | const orderPayLoad={orders: [{country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5"}]};
  5  | let response;
> 6  | test.beforeAll( async()=>
     |      ^ "beforeAll" hook timeout of 40000ms exceeded.
  7  | {
  8  |     //Login API
  9  |     const apiContext =await request.newContext();
  10 |     const apiUtils =new APiUtils(apiContext,loginPayLoad);
  11 |     response=await apiUtils.createOrder(orderPayLoad);
  12 | });
  13 | 
  14 | 
  15 | test('@API Place Order',async({page}) =>
  16 | {
  17 |   
  18 |     await page.addInitScript( value=>
  19 |         {
  20 |             window.localStorage.setItem('token',value);
  21 |         }, response.token);
  22 |     await page.goto("https://rahulshettyacademy.com/client");
  23 |     const email="dhananjay1.more@gmail.com";
  24 |     const productName='ZARA COAT 3';
  25 |     
  26 |     await page.locator("button[routerlink*=myorders]").click();
  27 |     await page.locator("tbody").waitFor();
  28 |     const rows =await page.locator("tbody tr");
  29 |     const rowsCount=await rows.count();
  30 |     for(let i=0;i<rowsCount;i++)
  31 |         {
  32 |             const rowOrderID=await rows.nth(i).locator("th").textContent();
  33 |             if(response.orderID.includes(rowOrderID))
  34 |                 {
  35 |                     await rows.nth(i).locator("button.btn-primary").first().click();
  36 |                     break;
  37 |                 }
  38 |         }
  39 |     const orderIDDetails=await page.locator("div.col-text").textContent();
  40 |    //wait page.pause();
  41 |     expect(response.orderID.includes(orderIDDetails)).toBeTruthy();
  42 | 
  43 | });
```