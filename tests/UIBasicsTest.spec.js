const {test, expect}=require('@playwright/test');
const { abort } = require('node:process');

test ('@Web Browser context Playwright test', async ({browser}) =>
{
    const context=await browser.newContext();
    const page=await context.newPage();

    //aborting API call
   // page.route('**/*.css', route=>route.abort())
    //page.route('**/*.{jpg,png,jpeg}', route=>route.abort());
    const userName=page.locator("#username");
    const signIn=page.locator("#signInBtn");
    const password=page.locator("[type='password']");
    const cardTitles=page.locator(".card-body a");

    //printing urls and status code
    page.on('request',request=>console.log(request.url()));
    page.on('response',response=>console.log(response.url(),response.status()));
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log (await page.title());
    await userName.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signIn.click();
    //console.log (await page.locator("[style*='block']").textContent());
    //await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    //fill, type
    //await userName.fill("");
    //await userName.fill("rahulshettyacademy");
    //await signIn.click;
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles=await cardTitles.allTextContents();
    console.log(allTitles);


});

test ('Page Playwright test', async ({page}) =>
{

    await page.goto("https://google.com");
    console.log (await page.title());
    await expect(page).toHaveTitle("Google");

});

test ('@Web UI Controls', async({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName=page.locator("#username");
    const signIn=page.locator("#signInBtn");
    const dropdown =page.locator("select.form-control");
    const documentLink=page.locator("[href*=documents-request]");

    await dropdown.selectOption("consult");
    //await page.pause();
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    console.log (await page.locator(".radiotextsty").last().isChecked());
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class","blinkingText");

}

);

test ('Child Window handle', async({browser}) =>
{
    const context =await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink=page.locator("[href*=documents-request]");
    const userName=page.locator("#username");

    const [newPage]=await Promise.all([
    context.waitForEvent('page'),
    documentLink.click(),
    ])
    const text=await newPage.locator(".red").textContent();
    console.log(text);
    const arrayText=text.split("@");
    const domain=arrayText[1].split(" ")[0];
    console.log(domain);
    await page.locator("#username").type(domain);
    //await page.pause();
    console.log(await page.locator("#username").inputValue());

});