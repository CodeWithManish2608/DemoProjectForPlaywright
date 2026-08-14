import{test, expect } from '@playwright/test'


test('DropdownValidations', async({page})=>{

    await page.goto('https://automationpracticehubapp.netlify.app/')

    const username = page.getByPlaceholder('Admin');
    await username.fill('Admin')
    const password = page.locator('#login-password');
    await password.fill('Hello@123')
    const loginButton = page.getByTestId('login-submit');
    await loginButton.click();


    const SelectDD =  page.locator('#country-dropdown')
    await SelectDD.selectOption('India')
9
    await expect(SelectDD).toHaveValue('india');

    const multiselectDD = page.locator('.multi-select-trigger');
    await multiselectDD.click();

    await page.getByRole('option', {name: 'Javascript'}).click()
    await page.getByRole('option', {name: 'Typescript'}).click()

    await expect(page.locator('#skills-dropdown')).toContainText('JavaScript')
    await expect(page.locator('#skills-dropdown')).toContainText('TypeScript')

    const searchableDD = page.locator('#searchable-dropdown');

    await searchableDD.fill('React')

    await page.getByRole('option', {name: 'React', exact:true}).click()

    await expect(searchableDD).toHaveValue('React')


})