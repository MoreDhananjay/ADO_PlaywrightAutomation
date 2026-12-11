const { test, expect } = require('@playwright/test');
test.describe.configure({mode:'parallel'});
test('@Web Pop up validations', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //await page.goto("https://google.com");
    //await page.goBack();
    //await page.goForward();
    //const hideTextBox=await page.locator("#displayed-text");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    //await page.pause();
    page.on('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover();
    //frame handling
    const framesPage = page.frameLocator("#courses-iframe");
    framesPage.locator("li a[href='lifetime-access']:visible").click();
    const textCheck = await framesPage.locator("div.text h2").textContent();
    console.log(textCheck.split(" ")[1]);

});

test('Screenshot and Visual compariosn', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    //screenshot element level
    await page.locator('#displayed-text').screenshot({path:'partialScreenshot.png'})
    await page.locator("#hide-textbox").click();
    //screenshot entire page
    await page.screenshot({path:'screenshot.png'});
    await expect(page.locator("#displayed-text")).toBeHidden();
});

test.skip('Visual', async ({ page }) => {

    await page.goto("https://www.google.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png')
});