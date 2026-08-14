import{test}from '../fixtures/auth'
import{expect, Page} from '@playwright/test'
import {validationSection} from '../pages/validationSection'



test('Validation of fields', async({page, auth})=>{

    const validation = new validationSection(page)

    await validation.validationOffields();
})