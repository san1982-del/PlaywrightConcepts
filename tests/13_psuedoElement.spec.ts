
import { FrameLocator, Locator, test } from '@playwright/test';

test("psuedo test", async ({ page })=>{
await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

//window.getComputedStyle(document.querySelector('label[for="input-firstname"]'), '::before').getPropertyValue('content')
let content = await page.evaluate(()=>{
    return window.getComputedStyle(document.querySelector('label[for="input-firstname"]')!, '::before')
    .getPropertyValue('content');
})
console.log(content);
await page.pause();
});
