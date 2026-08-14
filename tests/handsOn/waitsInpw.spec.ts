import {test, expect} from '@playwright/test'

test('Table Validation', async ({page, context})=>{

    await page.goto('https://automationpracticehubapp.netlify.app/')

    const username = page.getByPlaceholder('Admin');
    await username.fill('Admin')
    const password = page.locator('#login-password');
    await password.fill('Hello@123')
    const loginButton = page.getByTestId('login-submit');
    await loginButton.click();

    await expect(page).toHaveTitle('You Can Do it')

    //autoWaits
    const submitButton = page.locator('#submit-btn')
    await submitButton.last().click();  
    await expect(page.getByTestId('button-alert')).toBeVisible();


    //link
    await page.getByRole('link', { name: 'Normal Link' }).click();
    await page.waitForURL('**/#normal-link');

    //Loader

    await page.getByRole('link', { name: 'Advanced Elements' }).click()

    await page.getByRole('button', { name: 'Load Users' }).click()

    await expect(page.locator('#user-data > div')).toHaveCount(5)


    //windows&Tab example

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


});