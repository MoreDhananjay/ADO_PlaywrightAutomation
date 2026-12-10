# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: WebAPIPart1_new.spec.ts >> Web API Part1
- Location: tests\WebAPIPart1_new.spec.ts:14:5

# Error details

```
Error: apiRequestContext.post: headers[0].value: expected string, got function
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | export class APIUtils_new {
  3  |     constructor(apiContext:any,loginPayload:any){
  4  |         this.apiContext=apiContext;
  5  |         this.loginPayload=loginPayload;
  6  |     }
  7  |     async getToken() {
  8  | 
  9  |         const loginResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
  10 |             {
  11 |                 data: this.loginPayload
  12 |             })
  13 |         const loginResponseJson = await loginResponse.json();
  14 |         const token = loginResponseJson.token;
  15 |         console.log(token);
  16 |         return this.getToken;
  17 |     }
  18 | 
  19 |     async createOrder(orderPayload:any){
  20 |         let response={};
  21 |         response.token=await this.getToken();
> 22 |          const orderResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
     |                                                      ^ Error: apiRequestContext.post: headers[0].value: expected string, got function
  23 |                 {
  24 |                     data: orderPayload,
  25 |                     headers: {
  26 |                         'authorization': response.token,
  27 |                         'content-type': 'application/json'
  28 |                     }
  29 |                 })
  30 |             const orderResponseJson = await orderResponse.json();
  31 |             console.log(orderResponseJson);
  32 |             const orderID = orderResponseJson.orders[0];
  33 |             response.orderID=orderID
  34 |             return response
  35 |     }
  36 | }
```