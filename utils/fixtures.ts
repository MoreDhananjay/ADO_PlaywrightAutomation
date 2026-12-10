//import { test as base, type Page } from '@playwright/test';

import {test as base , type Page} from '@playwright/test';
import {request} from '@playwright/test'
const loginPayLoad = { userEmail: "dhananjay1.more@gmail.com", userPassword: "India@2025" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5" }] };
import { APIUtils_new } from './APIUtils_new';
type Fixture ={
    authenticatedPage:Page
    createOrder:any
    testDataForOrder:any
}

export const customtest=base.extend<Fixture>({
    authenticatedPage:async({browser},use)=>{
        const context =await browser.newContext();
        const page =await context.newPage();
         try {
            await page.goto('https://rahulshettyacademy.com/client');
            await page.getByPlaceholder('email@example.com', { exact: true }).fill('dhananjay1.more@gmail.com');
            await page.getByPlaceholder('enter your passsword', { exact: true }).fill('India@2025');
            await page.getByRole('button', { name: 'Login' }).click();
            await page.waitForLoadState('networkidle');
            await use(page);
        } finally {
            await context.close();
        }
    },
    createOrder:async({},use:any)=>{
            const apiContext = await request.newContext();
            const apiUtils = new APIUtils_new(apiContext, loginPayLoad);
            const response = await apiUtils.createOrder(orderPayLoad);
            await use(response);
            await apiContext.dispose();

    },
    testDataForOrder:{
        productName:'Adidas Orgional',
        productOwner:'Anand'
    }

})
