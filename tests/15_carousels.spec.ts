import { Locator, test, expect } from '@playwright/test';

test("Carousels Selection test", async ({ page })=>{
await page.goto("https://noon.com");
//let proucttext = 'Apple iPhone 17 Pro Max 256 GB Silver 5G (eSim only) With FaceTime - International Version';
let proucttext = 'naveen';

while(true){

    let actualproduct = await page.getByRole('heading', {level:2}).filter({hasText:proucttext}).first().isVisible();
    console.log(`product presence`, actualproduct)
    if(actualproduct){
        await page.getByRole('heading', {level:2}).filter({hasText:proucttext}).first().click();
        break;
    }
    else{
   
    let nextElement = page.getByRole('button', { name: 'Scroll next products' }).nth(0);
    //await page.waitForTimeout(1000);
    let disableCheck = await nextElement.isDisabled();

    console.log('nextelement' , disableCheck);
        if(disableCheck){
            console.log("pagintion over");
            break;
        }
    await nextElement.click()
     // wait for carousel animation/render
    await expect(nextElement).toBeVisible();//IS auto-retrying and waiting.
        }
}
await page.pause();

});

