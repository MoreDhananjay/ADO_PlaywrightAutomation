import {test, expect} from '@playwright/test';

test('Playwright special locator',async({page})=>{

    
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByPlaceholder("Password").fill("abc");
    const submitBtn=page.getByRole("button",{name:'Submit'});
    await expect(submitBtn).toBeVisible();
    await submitBtn.click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    //Assertion  - verify success message is displayed
    const successMessage =page.locator(".alert-success");
    await expect(successMessage).toBeVisible();
    await expect(successMessage).toContainText("Success! The Form has been submitted successfully!");
    //await page.pause();
    const shopLink =page.getByRole("link",{name:"Shop"});
    await shopLink.click();
    await expect(page).toHaveURL(/.*shop/);
    await page.locator("app-card").filter({hasText:'iphone X'}).getByRole("button",{name:'Add'}).click();

    const cartButton = page.locator("a.nav-link.btn-primary");
    await expect(cartButton).toContainText("1");




});