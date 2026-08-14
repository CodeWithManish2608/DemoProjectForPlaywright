import{test} from '../fixtures/auth';
import {DragDrop} from '../pages/drangAndDrop';

test('validation of drag to drop', async({page, auth})=>{


    const dd = new DragDrop(page)
    await dd.dragNdropWithoutMouse()
    //await dd.ddWithMouse()

})