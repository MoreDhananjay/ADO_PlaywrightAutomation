const {test,expect,request} =require('@playwright/test');
const {APiUtils}=require('../utils/APiUtils')
const loginPayLoad= {userEmail: "dhananjay1.more@gmail.com", userPassword: "India@2025"};
const orderPayLoad={orders: [{country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5"}]};
let response;
test.beforeAll( async()=>
{
    //Login API
    const apiContext =await request.newContext();
    const apiUtils =new APiUtils(apiContext,loginPayLoad);
    response=await apiUtils.createOrder(orderPayLoad);
});


test.skip('@API Place Order',async({page}) =>
{
  
    await page.addInitScript( value=>
        {
            window.localStorage.setItem('token',value);
        }, response.token);
    await page.goto("https://rahulshettyacademy.com/client");
    const email="dhananjay1.more@gmail.com";
    const productName='ZARA COAT 3';
    
    await page.locator("button[routerlink*=myorders]").click();
    await page.locator("tbody").waitFor();
    const rows =await page.locator("tbody tr");
    const rowsCount=await rows.count();
    for(let i=0;i<rowsCount;i++)
        {
            const rowOrderID=await rows.nth(i).locator("th").textContent();
            if(response.orderID.includes(rowOrderID))
                {
                    await rows.nth(i).locator("button.btn-primary").first().click();
                    break;
                }
        }
    const orderIDDetails=await page.locator("div.col-text").textContent();
   //wait page.pause();
    expect(response.orderID.includes(orderIDDetails)).toBeTruthy();

});