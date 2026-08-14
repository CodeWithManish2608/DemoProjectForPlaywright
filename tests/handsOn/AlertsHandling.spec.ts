import { test, expect } from '@playwright/test';

test('Handle all alerts with assertions', async ({ page }) => {

    

    await page.goto('https://automationpracticehubapp.netlify.app/')

    const username = page.getByPlaceholder('Admin');
    await username.fill('Admin')
    const password = page.locator('#login-password');
    await password.fill('Hello@123')
    const loginButton = page.getByTestId('login-submit');
    await loginButton.click();

    await page.locator('#nav-advanced-elements').click();

    page.once('dialog', async a=>{
        expect(a.type()).toBe('alert');
        expect(a.message()).toContain('This is a simple alert!');
        await a.accept();
    })
    
    await page.getByTestId('simple-alert-btn').click();


    page.once('dialog', async b=>{
        expect(b.type()).toBe('confirm')
        expect(b.message()).toContain('Do you confirm this action?')
        await b.dismiss();
    })
    await page.locator('#confirm-alert-btn').click();



    page.once('dialog', async c=>{
        expect(c.type()).toBe('prompt')
        await c.accept('Hello World')
    })

    await page.getByLabel('Prompt Alert').click()
    await page.waitForTimeout(3000);


});