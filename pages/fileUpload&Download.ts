import{Page, expect} from '@playwright/test'

export class uploadAndDownload {
    constructor(private page:Page) {
        
    }

    async fileUpload()
    {
        //Logic for upload
        await this.page.locator('#nav-advanced-elements').click();

        const fileUploadButton = this.page.getByLabel('Upload File');

        await fileUploadButton.setInputFiles('tests/testData/Simple.pdf')

        await expect(this.page.locator('#uploaded-filename')).toHaveText('Uploaded: Simple.pdf')
    }

  
    async fileDownload()
    {
        //logic for download

        const downloadPromise = this.page.waitForEvent('download')

        await this.page.getByTestId('download-btn').click();

        const download = downloadPromise;

        console.log((await download).suggestedFilename())

       



    }
}