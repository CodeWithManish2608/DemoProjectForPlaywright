import{expect} from '@playwright/test'
import{test}from '../fixtures/auth'
import {keyboardActions}from '../pages/keyboardActions'

test('validation of keyboard actions', async({page, auth})=>{
    test.setTimeout(120000)
  const keyboard = new keyboardActions(page)
    await keyboard.keyActions()

})