
const { test, expect } = require('@playwright/test');

test('ATS-8-TC-002-Verify-Login-Failed', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name')
        .fill('standard_user');

    await page.locator('#password')
        .fill('wrong_password');

    await page.locator('#login-button')
        .click();

    await expect(
        page.locator('[data-test="error"]')
    ).toBeVisible();

    // Screenshot luôn được tạo
    await page.screenshot({
        path: 'screenshots/login-failure.png',
        fullPage: true
    });

});
``