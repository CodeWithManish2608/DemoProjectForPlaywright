import{Page}from'@playwright/test'

export class keyboardActions {
    constructor(private page:Page) {}

    async keyActions()
    {
        const firstName = this.page.locator('#first-name')
        const lastName = this.page.locator('#last-name')
        const email = this.page.locator('#email')
        const password = this.page.locator('#password')
        const feedback = this.page.locator('#feedback')
        const submitButton = this.page.locator('#submit-btn').first()

        await firstName.click()
        await this.page.keyboard.type('Play')

        await this.page.keyboard.press('Tab')

        await lastName.click()
        await this.page.keyboard.type('Testing')
        
     

        await submitButton.focus()
        await submitButton.press('Enter')

        await this.page.waitForTimeout(3000)
  
   
    }
}
