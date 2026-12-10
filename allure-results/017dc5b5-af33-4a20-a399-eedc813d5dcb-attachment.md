# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: WebAPIPart2_practise1.spec.ts >> Browser Context-Validating Login
- Location: tests\WebAPIPart2_practise1.spec.ts:18:5

# Error details

```
ReferenceError: email is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8] [cursor=pointer]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - text: 
    - link "🎯 I'll help you prepare for your next QA job — Explore the QA Career Accelerator." [ref=e11] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/qa-career-accelerator-job-ready
    - list [ref=e12]:
      - listitem [ref=e13] [cursor=pointer]:
        - button " HOME" [ref=e14]:
          - generic [ref=e15]: 
          - text: HOME
      - listitem
      - listitem [ref=e16] [cursor=pointer]:
        - button " ORDERS" [ref=e17]:
          - generic [ref=e18]: 
          - text: ORDERS
      - listitem [ref=e19] [cursor=pointer]:
        - button " Cart" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
      - listitem [ref=e22] [cursor=pointer]:
        - button "Sign Out" [ref=e23]:
          - generic [ref=e24]: 
          - text: Sign Out
  - text:    
  - generic [ref=e25]:
    - paragraph [ref=e26]: Home | Search
    - heading "Filters" [level=4] [ref=e28]
    - generic [ref=e29]:
      - textbox "search" [ref=e31]
      - generic [ref=e32]:
        - heading "Price Range" [level=6] [ref=e33]
        - generic [ref=e34]:
          - textbox "Min Price" [ref=e36]
          - textbox "Max Price" [ref=e38]
      - generic [ref=e39]:
        - heading "Categories" [level=6] [ref=e40]
        - generic [ref=e42]: 
        - generic [ref=e43]:
          - checkbox [ref=e44]
          - generic [ref=e45]: fashion
        - generic [ref=e46]:
          - checkbox [ref=e47]
          - generic [ref=e48]: electronics
        - generic [ref=e49]:
          - checkbox [ref=e50]
          - generic [ref=e51]: household
      - generic [ref=e52]:
        - heading "Sub Categories" [level=6] [ref=e53]
        - generic [ref=e55]: 
        - generic [ref=e56]:
          - checkbox [ref=e57]
          - generic [ref=e58]: t-shirts
        - generic [ref=e59]:
          - checkbox [ref=e60]
          - generic [ref=e61]: shirts
        - generic [ref=e62]:
          - checkbox [ref=e63]
          - generic [ref=e64]: shoes
        - generic [ref=e65]:
          - checkbox [ref=e66]
          - generic [ref=e67]: mobiles
        - generic [ref=e68]:
          - checkbox [ref=e69]
          - generic [ref=e70]: laptops
      - generic [ref=e71]:
        - heading "Search For" [level=6] [ref=e72]
        - generic [ref=e74]: 
        - generic [ref=e75]:
          - checkbox [ref=e76]
          - generic [ref=e77]: men
        - generic [ref=e78]:
          - checkbox [ref=e79]
          - generic [ref=e80]: women
  - generic [ref=e81]:
    - generic [ref=e82]:
      - generic [ref=e83]:
        - generic [ref=e84]: Showing 3 results |
        - generic [ref=e85]: User can only see maximum 9 products on a page
      - generic [ref=e86]:
        - generic [ref=e88]:
          - img [ref=e89]
          - generic [ref=e90]:
            - heading "ADIDAS ORIGINAL" [level=5] [ref=e91]
            - generic [ref=e93]: $ 11500
            - button "View" [ref=e94] [cursor=pointer]:
              - generic [ref=e95]: 
              - text: View
            - button " Add To Cart" [ref=e96] [cursor=pointer]:
              - generic [ref=e97]: 
              - text: Add To Cart
        - generic [ref=e99]:
          - img [ref=e100]
          - generic [ref=e101]:
            - heading "ZARA COAT 3" [level=5] [ref=e102]
            - generic [ref=e104]: $ 11500
            - button "View" [ref=e105] [cursor=pointer]:
              - generic [ref=e106]: 
              - text: View
            - button " Add To Cart" [ref=e107] [cursor=pointer]:
              - generic [ref=e108]: 
              - text: Add To Cart
        - generic [ref=e110]:
          - img [ref=e111]
          - generic [ref=e112]:
            - heading "iphone 13 pro" [level=5] [ref=e113]
            - generic [ref=e115]: $ 55000
            - button "View" [ref=e116] [cursor=pointer]:
              - generic [ref=e117]: 
              - text: View
            - button " Add To Cart" [ref=e118] [cursor=pointer]:
              - generic [ref=e119]: 
              - text: Add To Cart
    - list "Pagination" [ref=e124]:
      - listitem [ref=e125]:
        - text: «
        - generic [ref=e126]:
          - text: Previous
          - generic [ref=e127]: page
      - listitem [ref=e128]:
        - generic [ref=e129]: You're on page
        - text: "1"
      - listitem [ref=e130]:
        - generic [ref=e131]:
          - text: Next
          - generic [ref=e132]: page
        - text: »
  - generic [ref=e133]: Design and Developed By - Kunal Sharma
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | let webContext:any;
  3  | 
  4  | test.beforeAll('',async({browser})=>{
  5  |     const context =await browser.newContext();
  6  |     const page =await context.newPage();
  7  |     await page.goto('https://rahulshettyacademy.com/client');
  8  |     await page.getByPlaceholder('email@example.com',{exact:true}).fill('dhananjay1.more@gmail.com');
  9  |     await page.getByPlaceholder('enter your passsword',{exact:true}).fill('India@2025');
  10 |     await page.getByRole('button',{name:'Login'}).click();
  11 |     await page.waitForLoadState('networkidle');
  12 |     await context.storageState({path:'stateNew.json'});
  13 |     webContext =await browser.newContext({storageState:'stateNew.json'})
  14 | 
  15 | 
  16 | })
  17 | 
  18 | test('Browser Context-Validating Login',async() =>
  19 | {
  20 |     const productName='ZARA COAT 3';
  21 |     const page =await webContext.newPage();
  22 |    
  23 |     const products=page.locator(".card-body");
  24 |     await page.goto("https://rahulshettyacademy.com/client");
  25 |   
  26 |     await page.locator(".card-body b").first().waitFor();
  27 |     const titles =await page.locator(".card-body b").allTextContents();
  28 |     console.log(titles);
  29 |     const count=await products.count();
  30 |     for (let i=0;i<count;++i)
  31 |     {
  32 |         if (await products.nth(i).locator("b").textContent() == productName)
  33 |         {
  34 |             await products.nth(i).locator("text= Add To Cart").click();
  35 |             break;
  36 |         }
  37 |     }
  38 |     await page.locator("[routerlink*='cart']").click();
  39 |     await page.locator("div li").first().waitFor();
  40 |     const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  41 |     expect(bool).toBeTruthy();
  42 |     await page.locator("button[type='button']").last().click();
  43 |     //await page.locator("text=Checkout").click();
  44 |     await page.locator("[placeholder*='Country']").pressSequentially("ind");
  45 |     const dropdown =await page.locator(".ta-results");
  46 |     await dropdown.waitFor();
  47 |     const optionsCount =await dropdown.locator("button").count();
  48 |     for(let i=0;i<optionsCount;++i)
  49 |         {
  50 |            const text =await dropdown.locator("button").nth(i).textContent();
  51 |             if(text.trim()=== "India")
  52 |                 {
  53 |                     dropdown.locator("button").nth(i).click();
  54 |                     break;
  55 |                 }
  56 |         }
  57 |     //await page.pause();
> 58 |     await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
     |                                                                                ^ ReferenceError: email is not defined
  59 |     await page.locator(".action__submit").click();
  60 |     await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  61 |     const orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
  62 |     console.log(orderID);
  63 |     await page.locator("button[routerlink*=myorders]").click();
  64 |     await page.locator("tbody").waitFor();
  65 |     const rows =await page.locator("tbody tr");
  66 |     const rowsCount=await rows.count();
  67 |     for(let i=0;i<rowsCount;i++)
  68 |         {
  69 |             const rowOrderID=await rows.nth(i).locator("th").textContent();
  70 |             if(orderID.includes(rowOrderID))
  71 |                 {
  72 |                     await rows.nth(i).locator("button.btn-primary").first().click();
  73 |                     break;
  74 |                 }
  75 |         }
  76 |     const orderIDDetails=await page.locator("div.col-text").textContent();
  77 |     expect(orderID.includes(orderIDDetails)).toBeTruthy();
  78 | 
  79 | });
```