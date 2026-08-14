import {Page, expect}from '@playwright/test'
import {faker} from '@faker-js/faker'

export class validationSection {
    constructor(private page: Page) {}

    async validationOffields()
    {
        //Locators
        const requiredField = this.page.locator('#required-field');
        const emailfield = this.page.locator('#validation-email');
        const submitBtn = this.page.locator('#validate-btn');
        const msg = this.page.getByTestId('success-message');
        //field
        const PersonName = faker.person.firstName();
        //emailfield
        const TestEmail = faker.internet.email();

        await requiredField.fill(PersonName);
        await emailfield.fill(TestEmail);
        await submitBtn.click();
        await expect(msg).toHaveText('All validations passed!')
    }

}
