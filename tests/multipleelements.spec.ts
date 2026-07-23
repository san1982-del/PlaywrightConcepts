
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext, Locator } from '@playwright/test';

test("multipleelements test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
  let allLinks: Locator[] = await page.locator('a.list-group-item').all();

  for(let e of allLinks){
    await e.highlight();
        let linkText = await e.innerText();
        console.log(linkText);
            if (linkText === 'Transactions'){
                   await e.click();
                    break;
                        }
  }
  await page.pause();
});
