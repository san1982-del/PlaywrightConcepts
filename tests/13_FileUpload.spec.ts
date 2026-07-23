import { test } from '@playwright/test';
//

//it should have attribute type='file'
test("FileUpload test", async ({ page })=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");
await page.locator('#single-file').setInputFiles("C:/Users/Sandeep/Desktop/uploadtest.txt")

await page.pause();
});

test("MultipleFileUpload test", async ({ page })=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");
await page.locator('#multi-file').setInputFiles([
        "C:/Users/Sandeep/Desktop/uploadtest.txt",
        "C:/Users/Sandeep/Desktop/uploadtest 1.txt"]);

await page.pause();
});

test("FileUpload with noTypeFile test", async ({ page })=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");

let [filechoose] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.locator('#custom-upload-btn').click()
])

filechoose.setFiles([
        "C:/Users/Sandeep/Desktop/uploadtest.txt",
        "C:/Users/Sandeep/Desktop/uploadtest 1.txt"
]);
await page.pause();
});