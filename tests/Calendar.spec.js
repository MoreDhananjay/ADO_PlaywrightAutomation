const {test, expect} =require('@playwright/test');

test("Calender validation", async({page})=>
    
    {
        const monthNumber="6";
        const date="5";
        const year="2027";
        const expectedList=[monthNumber,date,year];
        await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
        await page.locator("div.react-date-picker__inputGroup").click();
        await page.locator(".react-calendar__navigation__label__labelText").click();
        await page.locator(".react-calendar__navigation__label__labelText").click();
        await page.getByText(year).click();
        await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber)-1).click();
        await page.locator("//abbr[text()='"+date+"']").click();
        const inputs=page.locator("input.react-date-picker__inputGroup__input");
        const count = await inputs.count();
        for(let i=0;i<count;i++)
            {
                //const domValue=await inputs.nth(i).getAttribute("value");
                const domValue=await inputs.nth(i).inputValue();
                expect(domValue).toEqual(expectedList[i]);
                console.log("values are matching");
            }
    });