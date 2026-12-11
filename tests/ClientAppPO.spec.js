const {test,expect}=require('@playwright/test');
const {customtest}=require('../utils/test-base');
const{POManager}=require('../pageobjects/POManager');
//Json->String->Object
const dataset=JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')));

for(const data of dataset)
{
test.skip(`@Web Client App Login for ${data.productName}`,async({page}) =>
{
    const poManager =new POManager(page);
 
    const products=page.locator(".card-body");
    
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.username,data.password)
    const dashboardPage= poManager.getDashboardPage();
    await dashboardPage.searchProductAddcart(data.productName);
    await dashboardPage.navigateToCart();

    const cartPage=poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(data.productName);
    await cartPage.checkout();

    const ordersReviewPage=poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderId=await ordersReviewPage.submitAndGetOrderID();
    console.log(orderId);

    await dashboardPage.navigateToOrders();

    const orderHistoryPage =poManager.getOrderHistoryPage();
    await orderHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await orderHistoryPage.getOrderID())).toBeTruthy();
    
});
}
customtest.skip(`Client App Login with fixture`,async({page,testDataForOrder}) =>
{
    const poManager =new POManager(page);
 
    const products=page.locator(".card-body");
    
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password)
    const dashboardPage= poManager.getDashboardPage();
    await dashboardPage.searchProductAddcart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();

    const cartPage=poManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.checkout();

   
    
});

