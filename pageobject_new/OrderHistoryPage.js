const{test,expect} =require('@playwright/test');

class OrderHistoryPage {

    constructor(page) {
        this.page = page;
        this.myOrders = page.locator("button[routerlink*=myorders]");
        this.ordersTable = page.locator("tbody");
        this.rows = page.locator("tbody tr");
        this.orderIDDetails = page.locator("div.col-text");
    }

    async searchOrderAndSelect(orderID) {

        await this.ordersTable.waitFor();
        const rows = await this.rows;
        const rowsCount = await rows.count();
        for (let i = 0; i < rowsCount; i++) {
            const rowOrderID = await rows.nth(i).locator("th").textContent();
            if (orderID.includes(rowOrderID)) {
                await rows.nth(i).locator("button.btn-primary").first().click();
                break;
            }
        }

    }

    async getOrderID(){

        return await this.orderIDDetails.textContent();

    }
}

module.exports={OrderHistoryPage}