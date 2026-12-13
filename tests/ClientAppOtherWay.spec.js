
const { test, expect } = require('@playwright/test');

test('Browser Context - Validating Error Login', async ({ page }) => {

    const email = process.env.E2E_EMAIL;
    const password = process.env.E2E_PASSWORD;
    const productName = 'ZARA COAT 3';

    // Login
    await page.goto('https://rahulshettyacademy.com/client');

    await page.getByPlaceholder('email@example.com').fill(email);
    await page.getByPlaceholder('enter your passsword').fill(password);

    await page.getByRole('button', { name: 'Login' }).click();

    // Validate product listing
    const productCard = page.locator('.card-body')
        .filter({ hasText: productName });

    await expect(productCard).toHaveCount(1);

    // Add product to cart
    await productCard.getByRole('button', {
        name: /Add To Cart/i
    }).click();

    // Identify Cart navigation button uniquely
    const cartButton = page.locator(
        'button[routerlink="/dashboard/cart"]'
    );

    await expect(cartButton).toBeVisible();

    // Navigate to cart
    await cartButton.click();

    // Validate cart page
    await expect(
        page.getByRole('heading', { name: 'My Cart' })
    ).toBeVisible();

    // Validate product in cart
    await expect(
        page.getByText(productName, { exact: true })
    ).toBeVisible();

    // Navigate to checkout
    const checkoutButton = page.getByRole('button', {
        name: 'Checkout'
    });

    await expect(checkoutButton).toBeVisible();
    await checkoutButton.click();

    // Country selection
    const countryInput = page.getByPlaceholder('Select Country');

    await countryInput.fill('Ind');

    const countryResults = page.locator('.ta-results');

    await expect(countryResults).toBeVisible();

    const indiaOption = countryResults.locator('button')
        .filter({ hasText: 'India' });

    await expect(indiaOption).toBeVisible();

    await indiaOption.click();

    await expect(countryInput).toHaveValue('India');

    // Place order
    await page.getByText('PLACE ORDER').click();

    // Verify order confirmation
    await expect(
        page.getByText('Thankyou for the order.')
    ).toBeVisible();

});
