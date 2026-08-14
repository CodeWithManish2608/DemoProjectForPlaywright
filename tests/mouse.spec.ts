import{test}from '../fixtures/auth'
import{Page}from '@playwright/test'
import{mouseActions}from '../pages/mouseActions'

test('validation of mouseActions', async({page,auth})=>{

    const mouse = new mouseActions(page)
    await mouse.hoverArea();
    await mouse.doubleClick();
    await mouse.RightClickArea();

})