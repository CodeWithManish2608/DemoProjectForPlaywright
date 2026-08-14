import { test } from "../fixtures/auth";
import { DragDrop } from "../pages/drangAndDrop";
import { uploadAndDownload } from "../pages/fileUpload&Download";
import { keyboardActions } from "../pages/keyboardActions";

test.describe("UI validations", () => {
  test("@Smoke validation of drag to drop", async ({ page, auth }) => {
    const dd = new DragDrop(page);
    await dd.dragNdropWithoutMouse();
    //await dd.ddWithMouse()
  });

  test("@Regression validation of files", async ({ page, auth }) => {
    const filesUp = new uploadAndDownload(page);
    await filesUp.fileUpload();
    await filesUp.fileDownload();
  });
});


test.describe("keyboardActions validations", () => {
  test("@Keyboard validation of keyboard actions", async ({ page, auth }) => {
    test.setTimeout(120000);
    const keyboard = new keyboardActions(page);
    await keyboard.keyActions();
  });
});
