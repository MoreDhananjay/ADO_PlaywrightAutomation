import {test,expect,request} from '@playwright/test';
import {customtest} from '../utils/fixtures'

customtest('Fixtures Demo',async({authenticatedPage,createOrder,testDataForOrder})=>{
    await authenticatedPage.goto('https://rahulshettyacademy.com/client/')
    await authenticatedPage.locator("button[routerlink*=myorders]").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderID)).toBeVisible();
    console.log(testDataForOrder.productName)

});