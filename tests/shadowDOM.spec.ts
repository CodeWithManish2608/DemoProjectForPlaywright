import{test}from '../fixtures/auth'
import{Page}from '@playwright/test'
import{shadowDOM}from '../pages/shadowDom'

test('validation of shadowDOM', async({page,auth})=>{

    const shadow = new shadowDOM(page)
    await shadow.HiddenDOM();
});