const { test, expect } = require('@playwright/test');

test('ATS-11-TC-005-Verify-Product-List', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name')
        .fill('standard_user');

    await page.locator('#password')
        .fill('secret_sauce');

    await page.locator('#login-button')
        .click();

    const products =
        page.locator('.inventory_item');

    await expect(products.first())
        .toBeVisible();

    await page.screenshot({
        path: 'screenshots/product-list.png',
        fullPage: true
    });

});