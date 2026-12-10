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

Locator: getByRole('combobox')
Timeout: 5000ms
- Expected  - 1
+ Received  + 5

- consult
+
+ 									Student
+ 									Teacher
+ 									Consultant
+ 								

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for getByRole('combobox')
    2 × locator resolved to <select class="form-control" data-style="btn-info">…</select>
      - unexpected value "
									Student
									Teacher
									Consultant
								"
    6 × locator resolved to <select class="form-control" data-style="btn-info" data-gtm-form-interact-field-id="0">…</select>
      - unexpected value "
									Student
									Teacher
									Consultant
								"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - link "Free Access to InterviewQues/ResumeAssistance/Material" [ref=e3] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/documents-request
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e4] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - generic [ref=e5]:
    - heading [level=3] [ref=e6]:
      - img [ref=e8]
    - generic [ref=e14]:
      - generic [ref=e15]:
        - generic [ref=e16]: "Username:"
        - textbox "Username:" [ref=e17]
      - generic [ref=e18]:
        - generic [ref=e19]: "Password:"
        - textbox "Password:" [ref=e20]
      - generic [ref=e22]:
        - generic [ref=e23] [cursor=pointer]:
          - text: Admin
          - radio "Admin" [checked] [ref=e24]
        - generic [ref=e26] [cursor=pointer]:
          - text: User
          - radio "User" [ref=e27]
      - combobox [ref=e30]:
        - option "Student"
        - option "Teacher"
        - option "Consultant" [selected]
      - generic [ref=e31]:
        - generic [ref=e32]:
          - checkbox "I Agree to the terms and conditions" [ref=e34]
          - generic [ref=e35]:
            - text: I Agree to the
            - link "terms and conditions" [ref=e36] [cursor=pointer]:
              - /url: "#"
        - button "Sign In" [ref=e37] [cursor=pointer]
      - paragraph [ref=e39]:
        - text: (username is
        - generic [ref=e40]: rahulshettyacademy
        - text: and Password is
        - generic [ref=e41]: Learning@830$3mK2
        - text: )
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
  40 |     // const dropdown =page.locator('select.form-control');
  41 |     // await dropdown.selectOption('Consultant');
  42 |     // await expect(dropdown).toHaveText('consult');
  43 | 
  44 |     const dropdown =page.getByRole('combobox');
  45 |     dropdown.selectOption({label:'Consultant'});
> 46 |     await expect(dropdown).toHaveText('consult');
     |                            ^ Error: expect(locator).toHaveText(expected) failed
  47 | })
```