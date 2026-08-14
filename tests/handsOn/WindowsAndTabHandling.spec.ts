import { test, expect } from '@playwright/test';

test('Handle all tabs and windows', async ({ page,context }) => {

    

    await page.goto('https://automationpracticehubapp.netlify.app/')

    const username = page.getByPlaceholder('Admin');
    await username.fill('Admin')
    const password = page.locator('#login-password');
    await password.fill('Hello@123')
    const loginButton = page.getByTestId('login-submit');
    await loginButton.click();

    await page.locator('#nav-advanced-elements').click();

 
    //page = Parent page
    //newPage1 = child 


       //newPage1 = child 
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('#open-window-btn').click()  //page = Parent page

    ])

    const heading1 = newPage.locator('#popup-heading'); //newPage1 = child 

    console.log(await heading1.innerText()); //newPage1 = child 
    await newPage.close();
//======================================================
     
    //newPage2 = child2 
     const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.getByLabel('Open New Tab').click()  //page = Parent page

    ])

    
    const heading2 = newTab.locator('#tab-heading')
    console.log(await heading2.innerText());
        await newTab.close();
// ======================================================
        const parent=page;
        await page.locator('#open-multi-windows-btn').click();
        await expect.poll(()=>context.pages().length).toBe(4);
        const pages = context.pages();

        for(let i =1; i<pages.length; i++)
        {
            console.log(await pages[i].title());
        }

    


   

});