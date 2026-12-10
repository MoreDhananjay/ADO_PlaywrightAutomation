import {test,expect, APIRequestContext} from '@playwright/test'
export class APIUtils_new {

    readonly apiContext;
    readonly loginPayload;

    constructor(apiContext:APIRequestContext,loginPayload:Record<string,any>){
        this.apiContext=apiContext;
        this.loginPayload=loginPayload;
    }
    async getToken() {

        const loginResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
            {
                data: this.loginPayload
            })
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log(token);
        return token
    }

    async createOrder(orderPayload:any){
        let response={};
        response.token=await this.getToken();
         const orderResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
                {
                    data: orderPayload,
                    headers: {
                        'authorization': response.token,
                        'content-type': 'application/json'
                    }
                })
            const orderResponseJson = await orderResponse.json();
            console.log(orderResponseJson);
            const orderID = orderResponseJson.orders[0];
            response.orderID=orderID
            return response
    }
}