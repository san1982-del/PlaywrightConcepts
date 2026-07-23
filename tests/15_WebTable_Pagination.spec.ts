
import { Locator, test } from '@playwright/test';

test("WebTable Pagination Multiple Selection test", async ({ page })=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html");
let pagecount = 0;
let count = 0;
while(true){
    let allUserchecks: Locator[] = await page.locator('#tableBody').locator('tr').filter({hasText:'john_doe'}).locator('input[type="checkbox"]').all();
        if(allUserchecks.length > 0){
            for(let checkbox of allUserchecks){
                await checkbox.click();
               count++;
            }
             pagecount++;
        }

        let next: Locator =  page.getByRole('button',{name:'›'});
        let disablecheck =  await next.isDisabled();
        if(disablecheck){
            break;
        }
    await next.click();               
}        
console.log(pagecount, count);
await page.pause();
});

test("WebTable Pagination Single Selection test", async ({ page })=>{
await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html");

while(true){
    let isUserPresent = await page.getByRole('cell', {name: 'sdsdsd'}).first().isVisible();
        if(isUserPresent){
           //await page.locator('#tableBody').locator('tr').filter({hasText:'pat_murphy'}).locator('input[type="checkbox"]').first().click();
           await page.locator('#dataTable tr').filter({hasText:'sdsdsd'}).first().locator('input[type="checkbox"]').check();
           break;
                        }
        else{

            let nextEle: Locator =  page.getByRole('button',{name:'›'});
            //await page.waitForTimeout(2000);
            let disablecheck =  await nextEle.isDisabled();
            if(disablecheck){
                //pagination is over
                console.log('Pagination is Over...');
                break;
                }
            await nextEle.click();               
            }
        }        
//await page.pause();
});
