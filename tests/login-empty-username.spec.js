const { test, expect } = require('@playwright/test');

test('ATS-9-TC-003-Verify-Empty-Username', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');

    // Username để trống

    await page.locator('#password')
        .fill('secret_sauce');

    await page.locator('#login-button')
        .click();

    await expect(
        page.locator('[data-test="error"]')
    ).toContainText('Username is required');

    await page.screenshot({
        path: 'screenshots/login-empty-username.png',
        fullPage: true
    });

});