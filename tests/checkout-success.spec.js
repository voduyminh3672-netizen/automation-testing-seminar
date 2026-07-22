const { test, expect } = require('@playwright/test');

test('ATS-15-TC-009-Checkout-Success', async ({ page }) => {

    // Login
    await page.goto('https://www.saucedemo.com');

    await page.locator('#user-name')
        .fill('standard_user');

    await page.locator('#password')
        .fill('secret_sauce');

    await page.locator('#login-button')
        .click();

    // Add Product
    await page.locator('button[id^="add-to-cart"]')
        .first()
        .click();

    // Open Cart
    await page.locator('.shopping_cart_link')
        .click();

    // Checkout
    await page.locator('#checkout')
        .click();

    // Customer Info
    await page.locator('#first-name')
        .fill('Minh');

    await page.locator('#last-name')
        .fill('Vo');

    await page.locator('#postal-code')
        .fill('70000');

    await page.locator('#continue')
        .click();

    // Finish Order
    await page.locator('#finish')
        .click();

    // Verify Success
    await expect(
        page.locator('.complete-header')
    ).toContainText(
        'Thank you for your order!'
    );

    // Screenshot
    await page.screenshot({
        path: 'screenshots/checkout-success.png',
        fullPage: true
    });

});