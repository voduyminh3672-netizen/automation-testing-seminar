const { test, expect } =
require('@playwright/test');

test('ATS-7-TC-001-Verify-Login-Success',
async ({ page }) => {

    await page.goto(
      'https://www.saucedemo.com'
    );

    await page.locator('#user-name')
      .fill('standard_user');

    await page.locator('#password')
      .fill('secret_sauce');

    await page.locator('#login-button')
      .click();

    await expect(page)
      .toHaveURL(/inventory/);

    await page.screenshot({
        path:'screenshots/login-success.png',
        fullPage:true
    });

});