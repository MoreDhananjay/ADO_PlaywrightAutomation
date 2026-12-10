# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UIBasicsTestPractise.spec.ts >> UI controls
- Location: tests\UIBasicsTestPractise.spec.ts:34:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('select.form-control')
- Expected  - 1
+ Received  + 5

- Consultant
+
+ 									Student
+ 									Teacher
+ 									Consultant
+ 								

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('select.form-control')
    4 × locator resolved to <select class="form-control" data-style="btn-info" data-gtm-form-interact-field-id="0">…</select>
      - unexpected value "
									Student
									Teacher
									Consultant
								"

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | import { request } from 'node:http';
  3  | 
  4  | test.skip('UI Basics',async({browser})=>{
  5  | 
  6  |     const context =await browser.newContext();
  7  |     const page=await context.newPage();
  8  | 
  9  |     const userName =page.locator('#username');
  10 |     const password =page.locator('#password');
  11 |     const signInButton =page.getByRole('button',{name:'Sign In',exact:true});
  12 |     const cardTitles =page.locator('.card-body a');
  13 | 
  14 |     //page.on('request',request=>console.log(request.url()));
  15 |     //page.on('response',reponse=>console.log(reponse.url(),reponse.status()))
  16 |     await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  17 |     console.log(await page.title());
  18 |     expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
  19 |     await userName.fill('rahulshettyacademy');
  20 |     await password.fill('Learning@830$3mK2');
  21 |     await signInButton.click();
  22 |     await page.waitForLoadState('networkidle')
  23 |     const cardTitlesText =await cardTitles.allTextContents();
  24 |     const cardTitlesTextNew =await cardTitles.allInnerTexts();
  25 |     console.log(cardTitlesText);
  26 |     console.log(cardTitlesTextNew)
  27 |     console.log(await cardTitles.first().textContent());
  28 |     console.log(await cardTitles.first().innerText())
  29 | 
  30 | 
  31 | 
  32 | })
  33 | 
  34 | test('UI controls',async({page})=>{
  35 |     await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  36 |     const userName =page.locator('#username');
  37 |     const password =page.locator('#password');
  38 |     const signInButton =page.getByRole('button',{name:'Sign In',exact:true});
  39 |     const cardTitles =page.locator('.card-body a');
  40 |     const dropdown =page.locator('select.form-control');
  41 |     await dropdown.selectOption('Consultant');
> 42 |     expect(dropdown).toHaveText('Consultant');
     |                      ^ Error: expect(locator).toHaveText(expected) failed
  43 | })
```