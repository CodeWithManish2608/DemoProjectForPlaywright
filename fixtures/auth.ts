import{test as base}from '@playwright/test';


type Myfixtures = {
    auth: any;
}

export const test = base.extend<Myfixtures>({
    auth: async({page}, use)=>
    {
    await page.goto(process.env.BASE_URL)

    const username = page.getByPlaceholder('Admin');
    await username.fill(process.env.Username)

    const password = page.locator('#login-password');
    await password.fill(process.env.Password)
    
    const loginButton = page.getByTestId('login-submit');
    await loginButton.click();

    await use(page)

    }
})