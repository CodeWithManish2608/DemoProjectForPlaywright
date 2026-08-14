import {test}from '../../fixtures/auth'
import {expect} from '@playwright/test'

test('Navigate To WebApp', async({page, auth})=>{



    await page.getByRole('button').nth(0).click()  //Submit

    // await page.waitForTimeout(2000)
   await page.getByRole('button').nth(1).click() //Save


    await page.getByRole('button').nth(2).click() //Reset


    await page.getByRole('button').last().click() //DisabledButton


})