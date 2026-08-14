import{expect} from '@playwright/test'
import{test}from '../fixtures/auth'
import{uploadAndDownload} from '../pages/fileUpload&Download'

test('validation of files', async({page, auth})=>{

    const filesUp = new uploadAndDownload(page)
    await filesUp.fileUpload();
    await filesUp.fileDownload();

})