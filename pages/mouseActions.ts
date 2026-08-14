import{Page, expect}from '@playwright/test'

export class mouseActions {
    constructor(private page: Page) { }

    async hoverArea()
    {
        const hoverArea = this.page.locator('#hover-area');
        await hoverArea.hover();

        const text = this.page.locator('#hover-text');
        await expect(text).toHaveText('This text appears on hover!')
    }

    async doubleClick()
    {
        const doubleClick= this.page.getByTestId('double-click-btn');
        await doubleClick.dblclick();

        const text = this.page.locator('#double-click-message');
        await expect(text).toHaveText('Double click detected successfully!')
    }

    async RightClickArea()
    {
        const rightclick = this.page.getByLabel('Right Click Area');
        await rightclick.click({
            button: 'right'
        })

        const contexMenu = this.page.locator('#context-menu');
        await expect(contexMenu).toBeVisible()

        await expect(this.page.locator('#context-menu-copy')).toBeVisible()
        await expect(this.page.locator('#context-menu-paste')).toBeVisible()
        await expect(this.page.locator('#context-menu-delete')).toBeVisible()
    }

}