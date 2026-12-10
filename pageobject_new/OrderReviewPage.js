const { test, expect } = require('@playwright/test');
class OrderReviewPage {

    constructor(page) {
        this.page = page;
        this.emailID = page.locator(".user__name [type='text']").first();
        this.country = page.locator("[placeholder*='Country']");
        this.dropdown = page.locator(".ta-results");
        this.submitButton = page.locator(".action__submit");
        this.orderConfirmationText == orderpage.locator(".hero-primary");
        this.orderID = page.locator('.em-spacer-1 .ng-star-inserted');

    }

    async searchCountryAndSelect(countryCode, countryName) {

        await this.country.pressSequentially("ind");
        const dropdown = await this.dropdown;
        await dropdown.waitFor();
        const optionsCount = await dropdown.locator("button").count();
        for (let i = 0; i < optionsCount; i++) {
            const text = await dropdown.locator("button").nth(i).textContent();
            if (text.trim() === "India") {
                await dropdown.locator("button").nth(i).click();
                break;
            }
        }

    }

    async verifyEmailID(username) {
        await expect(this.emailID).toHaveText(username);
    }

    async submitAndGetOrderID() {

        await this.submit.click();
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
        return await this.orderID.textContent();
        //console.log(orderID);
    }
}

module.exports={OrderReviewPage}