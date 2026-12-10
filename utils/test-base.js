const base=require('@playwright/test');

exports.customtest=base.test.extend(

    {
        testDataForOrder:{
        username: "dhananjay1.more@gmail.com",
        password: "India@2025",
        productName: "ZARA COAT 3"
    }
    }
)