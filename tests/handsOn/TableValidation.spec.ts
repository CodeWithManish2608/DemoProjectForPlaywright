import {test, expect} from '@playwright/test'

test('Table Validation', async ({page})=>{

    await page.goto('https://automationpracticehubapp.netlify.app/')

    const username = page.getByPlaceholder('Admin');
    await username.fill('Admin')
    const password = page.locator('#login-password');
    await password.fill('Hello@123')
    const loginButton = page.getByTestId('login-submit');
    await loginButton.click();

    await expect(page).toHaveTitle('QA Automation Playground')

    await page.locator('#nav-advanced-elements').click();

    const staticTable = page.locator('table').first();

    const rows = staticTable.locator('tbody tr');

    const count = await rows.count();

    console.log(count)
    
    const OnlyEngineers = rows.filter({hasText: 'Engineering'});

    const EngineeringCount = await OnlyEngineers.count();

    console.log(EngineeringCount)

    const SalaryTexts = await staticTable.locator('tbody tr td:nth-child(4)').allTextContents();


    console.log(SalaryTexts)


    const Salaries = SalaryTexts.map(s => Number(s.replace(/[$,]/g, '')))

    console.log('Highest', Math.max(...Salaries));
    console.log('Lowest', Math.min(...Salaries));




})