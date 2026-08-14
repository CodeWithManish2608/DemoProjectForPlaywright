import{Page, expect}from '@playwright/test'

export class shadowDOM {
    constructor(private page: Page) { }

    async HiddenDOM()
    {
            const fillToshadow = this.page.locator('#shadow-input')
            const submitButton =  this.page.locator('#shadow-button')
            const result = this.page.locator('#shadow-result')
            await this.page.getByTestId('nav-advanced-elements').click();
            await fillToshadow.fill('Hello')
            await submitButton.click();
            await expect(result).toHaveText('Shadow DOM submitted: Hello')
    }
}