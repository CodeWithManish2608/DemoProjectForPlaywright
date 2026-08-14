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

    //frame
    const frame = page.frameLocator('#iframe-section');

    await frame.locator('#iframe-input').fill('Hello');

    await frame.locator('#iframe-submit').click();

    await expect(frame.locator('#iframe-message')).toHaveText('Submitted: Hello')


    //NestedIframe
    const childFrame = page.frameLocator('#parent-iframe').frameLocator('#child-iframe');

    await childFrame.locator('#child-iframe-input').fill('hello child')

    await childFrame.locator('#child-iframe-submit').click();

    await expect(childFrame.locator('#child-iframe-message')).toHaveText('Child submitted: hello child')




});