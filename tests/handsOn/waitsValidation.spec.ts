import { test, expect } from '@playwright/test';

test('IframeValidation', async ({ page }) => {

    await page.goto('https://automationpracticehubapp.netlify.app/')
    test.setTimeout(45000)
    const username = page.getByPlaceholder('Admin');
    await username.fill('Admin')
    const password = page.locator('#login-password');
    await password.fill('Hello@123')
    const loginButton = page.getByTestId('login-submit');
    await loginButton.click();
    await page.locator('#nav-advanced-elements').click();
  //Action --> State --> Assertion
    await page.getByTestId('load-users-btn').click();

    await page.locator('#user-data > div').first().waitFor({
    state: 'visible'
    });

    await expect(
    page.locator('#user-data > div')
    ).toHaveCount(5);


});