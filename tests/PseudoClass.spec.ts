import { FrameLocator, Locator, test } from '@playwright/test';

test("Pseudo element test", async ({ page })=>{
await page.goto("");

await page.evaluate(()=>{
    return window.getComputedStyle(document.querySelector('label[for="input-firstname"]')!, '::before').getPropertyValue('content');
});
await page.getByRole('button', {name:'Learn'}).locator('svg').click();

await page.pause();
});