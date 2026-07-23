import { expect, test } from '@playwright/test';
import fs from 'fs';


test("FileDownload test", async ({ page })=>{
await page.goto("https://the-internet.herokuapp.com/download");

let [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', {name:'random_data.txt'}).click()
]);

//during download make sure there is no error
expect(await download.failure()).toBeNull();

//get the file name
console.log('file name: ', download.suggestedFilename());

//save to a specific path
let filepath = './downloads/'+download.suggestedFilename();
await download.saveAs(filepath);

//verify the fileExists
expect(fs.existsSync(filepath)).toBeTruthy();

//verify the fileSize:>0
let fileSize = fs.statSync(filepath).size;
console.log('fileSize in bytes:', fileSize);
expect(fileSize).toBeGreaterThan(0);

});