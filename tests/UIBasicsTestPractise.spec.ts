import {test,expect} from '@playwright/test';
import { request } from 'node:http';

test.skip('UI Basics',async({browser})=>{

    const context =await browser.newContext();
    const page=await context.newPage();

    const userName =page.locator('#username');
    const password =page.locator('#password');
    const signInButton =page.getByRole('button',{name:'Sign In',exact:true});
    const cardTitles =page.locator('.card-body a');

    //page.on('request',request=>console.log(request.url()));
    //page.on('response',reponse=>console.log(reponse.url(),reponse.status()))
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
    expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');
    await signInButton.click();
    await page.waitForLoadState('networkidle')
    const cardTitlesText =await cardTitles.allTextContents();
    const cardTitlesTextNew =await cardTitles.allInnerTexts();
    console.log(cardTitlesText);
    console.log(cardTitlesTextNew)
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.first().innerText())



})

test.skip('UI controls',async({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const userName =page.locator('#username');
    const password =page.locator('#password');
    const signInButton =page.getByRole('button',{name:'Sign In',exact:true});
    const cardTitles =page.locator('.card-body a');
    // const dropdown =page.locator('select.form-control');
    // await dropdown.selectOption('Consultant');
    // await expect(dropdown).toHaveText('consult');

    //radio button
    const radioButton =page.getByRole('radio',{name:'User'});
    await radioButton.click();

    const okayButton =page.getByRole('button',{name:'Okay'});
    await okayButton.click();
    await expect(radioButton).toBeChecked();
    //checkbox check and uncheck assertions
    const termsCheckBox= page.getByRole('checkbox',{name:/terms and conditions/i});
    await termsCheckBox.check();
    await expect(termsCheckBox).toBeChecked();
    await termsCheckBox.uncheck();
    await expect(termsCheckBox).not.toBeChecked();


    //dropdown verification
    const dropdown =page.getByRole('combobox');
    //await dropdown.selectOption({label:'Consultant'});
    await dropdown.selectOption('Consultant')
    await expect(dropdown).toHaveValue('consult');
})

test('handling child window/child page',async({browser})=>{

    const context =await browser.newContext();
    const page =await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentLink =page.getByRole('link',{name:/Free Access to InterviewQues/})
    const [newPage]=await Promise.all([
        context.waitForEvent('page'),
        documentLink.click()
    ])

    const text=await newPage.getByText(/Please email us at mentor/).innerText();
    console.log(text)

})