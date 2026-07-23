import { Locator, test, expect } from '@playwright/test';

test("assignment carou test", async ({ page })=>{

   await page.goto("https://naveenautomationlabs.com/opencart/ui/carousel.html");   
   let checkProduct = page.getByRole('heading', {level:2}).filter({hasText:'sfdsfsdfs'}).first();

   while(true){
    let nextButton: Locator = page.getByRole('button', { name: 'Scroll next products' });
    await nextButton.click({timeout:3000});
    //await page.waitForTimeout(3000);

    console.log(await nextButton.getAttribute('Disabled'));
    let nextButtonCheck = await nextButton.isDisabled();
    
    console.log(nextButtonCheck);
        if(nextButtonCheck){
            console.log("pagination is over");
            break;
        } 
}

await page.pause();

});


test("assignment Carousel test", async ({ page })=>{

   await page.goto("https://naveenautomationlabs.com/opencart/ui/carousel.html");
   let checkProduct = page.getByRole('heading', {level:2}).filter({hasText:'Elite'}).first();
   
   while(true){

   if (await checkProduct.isVisible()){
    console.log(await checkProduct.innerText());
   }
     
let nextButton = page.getByRole('button', { name: 'Scroll next products' });
// await page.waitForTimeout(1000);
let nextButtonCheck = await nextButton.isDisabled(); 
    if(nextButtonCheck){
        console.log("pagination is over");
        break;
     }
   
    await nextButton.click();
    await expect(nextButton).toBeVisible();
}

await page.pause();

});