import { test, expect } from '@playwright/test';

test.beforeAll(async ()=>{
    console.log('1.I run beforeAll to generate Test data')
})
test.beforeEach(async ({page})=>{
    console.log('2.I run beforeEach Test to do validation')
    await page.goto('https://automationpracticehubapp.netlify.app/')
})
test.afterEach(async ()=>{
    console.log('4.I run afterEach Test to perform any action after validation')
})
test.afterAll(async ()=>{
    console.log('5.I run at last afterAll to teardown process')
})

test('Validation Of Login Page', async ({ page }) => {

    console.log('3.Test Execution Started');
    
    const username = page.getByPlaceholder('Admin');
    const password = page.locator('#login-password');
    const loginButton = page.getByTestId('login-submit');
    await username.fill('Admin');
    await password.fill('Hello@123');
    await loginButton.click();
    await expect(page).toHaveTitle('You Can Do it')
});