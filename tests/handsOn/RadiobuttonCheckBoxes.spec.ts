import{expect} from '@playwright/test';
import{test} from '../../fixtures/auth';



test('Validation for check&uncheck', async({page, auth})=>{

    const RadioMale = page.locator('#gender-male')
    await RadioMale.check()
    await expect(RadioMale).toBeChecked();
    const msg = await page.locator('#radio-selection').textContent()

    console.log(msg)


    const checkboxTerms = page.locator('#terms-checkbox');
    await checkboxTerms.check()
    await expect(checkboxTerms).toBeChecked()
    const msg1 = await page.locator('#checkbox-selection').textContent()

    console.log(msg1)
})
     