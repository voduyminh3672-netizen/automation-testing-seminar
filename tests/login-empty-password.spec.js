const { test, expect } = require('@playwright/test');

test('ATS-10-TC-004-Verify-Empty-Password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');

    // Username hợp lệ
    await page.locator('#user-name')
        .fill('standard_user');

    // Password để trống

    await page.locator('#login-button')
        .click();

    await expect(
        page.locator('[data-test="error"]')
    ).toContainText('Password is required');

    await page.screenshot({
        path: 'screenshots/login-empty-password.png',
        fullPage: true
    });

});