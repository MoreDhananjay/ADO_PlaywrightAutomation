# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ClientAppPO_new.spec.js >> Client app login
- Location: tests\ClientAppPO_new.spec.js:5:1

# Error details

```
Error: locator.fill: Test ended.
Call log:
  - waiting for locator('#userEmail')
    - waiting for" https://rahulshettyacademy.com/client/" navigation to finish...
    - navigated to "https://rahulshettyacademy.com/client/"

```

# Test source

```ts
  1  | const {test,expect} =require ('@playwright/test');
  2  | class LoginPage{
  3  | 
  4  |     constructor(page){
  5  |         this.page=page;
  6  |         this.signInButton = page.locator("[value='Login']");
  7  |         this.userEmail= page.locator("#userEmail");
  8  |         this.userPassword = page.locator("#userPassword");
  9  |     }
  10 | 
  11 |     async goTo(){
  12 |         await this.page.goto("https://rahulshettyacademy.com/client")
  13 |     }
  14 | 
  15 |     async validLogin(username, password){
> 16 |         await this.userEmail.fill(username);
     |                              ^ Error: locator.fill: Test ended.
  17 |         await this.userPassword.fill(password);
  18 |         await this.signInButton.click();
  19 |         
  20 |     }
  21 | }
  22 | 
  23 | module.exports={LoginPage}
```