const { test, expect } = require('@playwright/test');

test('ATS-12-TC-006-Verify-Product-Detail', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name')
        .fill('standard_user');

    await page.locator('#password')
        .fill('secret_sauce');

    await page.locator('#login-button')
        .click();

    await page.locator('.inventory_item_name')
        .first()
        .click();

    await expect(page)
        .toHaveURL(/inventory-item/);

    await page.screenshot({
        path: 'screenshots/product-detail.png',
        fullPage: true
    });

});