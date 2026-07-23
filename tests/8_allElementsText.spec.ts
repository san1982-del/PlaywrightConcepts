
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext, Locator } from '@playwright/test';

test("multipleelements test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
  let allLinksCount : number = await page.locator('a.list-group-item').count();
    console.log(allLinksCount);

  let allLinksText: String[] = await page.locator('a.list-group-item').allInnerTexts();

  for(let e of allLinksText){
        console.log(e);
  }

});


test("multipleelements carwale test", async ({ page })=>{

  await page.goto("https://www.carwale.com/maruti-suzuki-cars/");
  let allLinksCount : number = await page.getByRole('listitem').filter({hasText:"Maruti"}).getByRole('heading').count();
    console.log(allLinksCount);

  let allLinksText: String[] = await page.getByRole('listitem').filter({hasText:"Maruti"}).getByRole('heading').allInnerTexts();

  for(let e of allLinksText){
        console.log(e);
  }
await page.pause();
});

test("multipleelements carprice test", async ({ page })=>{

  await page.goto("https://www.carwale.com/maruti-suzuki-cars/");
  let allLinksCount : number = await page.getByRole('listitem').filter({hasText:"Maruti"}).getByText('Rs.').count();
    console.log(allLinksCount);

  let allLinksPriceText: String[] = await page.getByRole('listitem').filter({hasText:"Maruti"}).getByText('Rs.').allInnerTexts();

  for(let e of allLinksPriceText){
    if(!e.includes('onwards'))
        console.log(e);
  }
await page.pause();
});

//Implemented filter(), includes(), ternary operator, callback function in filter method
test(" carname and carprice test", async ({ page })=>{

  await page.goto("https://www.carwale.com/kia-cars/",{waitUntil:'load'});
  let allLinksCount : number = await page.getByRole('listitem').filter({hasText:"Kia"}).getByText('Rs.').count();
    console.log(allLinksCount);

  let allcarNameText: String[] = await page.getByRole('heading', {name: 'Kia',level:3}).allInnerTexts();

  let allcarPriceText: String[] = await page.getByRole('listitem').filter({hasText:"Kia"}).getByText('Rs.').allInnerTexts();
  
  const fileterdArray = allcarPriceText.filter(item => !item.includes('onwards'));
  const maxLength = Math.max(allcarNameText.length,fileterdArray.length);

  for(let i =0; i<maxLength; i++){

    const name = (allcarNameText[i]|| "").padEnd(10);
    const price = fileterdArray[i] !== undefined ? fileterdArray[i] : "" ;

    console.log(`${name} | ${price}`);

  }
  
await page.pause();
});