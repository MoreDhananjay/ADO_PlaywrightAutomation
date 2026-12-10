const {test,expect} =require ('@playwright/test');

const {LoginPage}= require('../pageobject_new/LoginPage');
const {DashboardPage}=require('../pageobject_new/DashboardPage')
const {CartPage} = require('../pageobject_new/CartPage');

test('Client app login',async({page})=>{
    const username="dhananjay1.more@gmail.com";
    const password ="India@2025";
    const productName='ZARA COAT 3';
    const loginPage =new LoginPage(page);
    await loginPage.goTo();
    await loginPage.validLogin(username,password);
    const dashboardPage =new DashboardPage(page);
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCart();

})