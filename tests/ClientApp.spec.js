const {test,expect}=require('@playwright/test');

test.skip('Browser Context-Validating Error Login',async({page}) =>
{
    const email="dhananjay1.more@gmail.com";
    const productName='ZARA COAT 3';
    const products=page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill("India@2025");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const titles =await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count=await products.count();
    for (let i=0;i<count;++i)
    {
        if (await products.nth(i).locator("b").textContent() == productName)
        {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("button[type='button']").last().click();
    //await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind");
    const dropdown =await page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount =await dropdown.locator("button").count();
    for(let i=0;i<optionsCount;++i)
        {
           const text =await dropdown.locator("button").nth(i).textContent();
            if(text.trim()=== "India")
                {
                    dropdown.locator("button").nth(i).click();
                    break;
                }
        }
    //await page.pause();
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderID);
    await page.locator("button[routerlink*=myorders]").click();
    await page.locator("tbody").waitFor();
    const rows =await page.locator("tbody tr");
    const rowsCount=await rows.count();
    for(let i=0;i<rowsCount;i++)
        {
            const rowOrderID=await rows.nth(i).locator("th").textContent();
            if(orderID.includes(rowOrderID))
                {
                    await rows.nth(i).locator("button.btn-primary").first().click();
                    break;
                }
        }
    const orderIDDetails=await page.locator("div.col-text").textContent();
    expect(orderID.includes(orderIDDetails)).toBeTruthy();

});