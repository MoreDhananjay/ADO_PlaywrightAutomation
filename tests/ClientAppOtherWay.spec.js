
const { test, expect } = require('@playwright/test');

test('Browser Context - Validating Error Login', async ({ page }) => {

    // Test data
    const email = process.env.E2E_EMAIL;
    const password = process.env.E2E_PASSWORD;
    const productName = 'ZARA COAT 3';

    // Validate environment variables
    if (!email || !password) {
        throw new Error('E2E_EMAIL or E2E_PASSWORD is missing');
    }

    // STEP 1: Navigate to application
    await page.goto('https://rahulshettyacademy.com/client');

    // STEP 2: Login
    await page.getByPlaceholder('email@example.com').fill(email);

    await page.getByPlaceholder('enter your passsword').fill(password);

    await page.getByRole('button', { name: 'Login' }).click();

    // STEP 3: Validate product listing
    const productCard = page.locator('.card-body')
        .filter({ hasText: productName });

    await expect(productCard).toHaveCount(1);

    // STEP 4: Add product to cart
    await productCard.getByRole('button', {
        name: /Add To Cart/i
    }).click();

    // STEP 5: Identify Cart navigation button
    const cartButton = page.locator(
        'button[routerlink="/dashboard/cart"]'
    );

    await expect(cartButton).toBeVisible();

    // STEP 6: Navigate to cart
    await cartButton.click();

    // STEP 7: Validate cart page
    await expect(
        page.getByRole('heading', { name: 'My Cart' })
    ).toBeVisible();

    // STEP 8: Validate product in cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible();

    // STEP 9: Click Checkout
    const checkoutButton = page.getByRole('button', {
        name: 'Checkout'
    });

    await expect(checkoutButton).toBeVisible();

    await checkoutButton.click();

    // STEP 10: Country selection
    const countryInput = page.getByPlaceholder('Select Country');

    await expect(countryInput).toBeVisible();

    // Enter country name character by character
    await countryInput.fill('');

    await countryInput.pressSequentially('Ind', {
        delay: 150
    });

    // Wait for India autocomplete suggestion
    const indiaOption = page.getByText('India', {
        exact: true
    }).first();

    await expect(indiaOption).toBeVisible({
        timeout: 15000
    });

    // Select India
    await indiaOption.click();

    // Validate selected country
    await expect(countryInput).toHaveValue('India');

    // STEP 11: Place order
    await page.getByText('PLACE ORDER').click();

    // STEP 12: Validate order confirmation
    await expect(
        page.getByText('Thankyou for the order.')
    ).toBeVisible();

});
