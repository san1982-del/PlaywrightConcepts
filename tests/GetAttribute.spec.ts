
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext, Locator } from '@playwright/test';

test("getAttributeValue test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    
    //using all() method we capture multiple elements storing in Locator array
    //all() method returns promise with Locator array.
    let links: Locator[] = await page.locator("//a[@class= 'list-group-item']").all();

    //lenght of array
    let totalLinks  = links.length;
    console.log(totalLinks);

    for(let e of links){
        let linkText = await e.innerText();
        let linkURL = await e.getAttribute('href');
        console.log(linkText  +" : "+ linkURL);
        if (linkText === 'Forgotten Password'){
        await e.click();
            break;
        }
    }
});
