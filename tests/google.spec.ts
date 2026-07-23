
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext } from '@playwright/test';

test("Google test", async ({ })=>{

  //let browser: Browser = await chromium.launch({channel:'chrome', headless: false});
  //let browser: Browser = await firefox.launch({headless: false});
  //let browser: Browser = await webkit.launch({headless: false});
  let browser: Browser = await chromium.launch({channel:'chromium', headless: false});
  let page : Page = await browser.newPage();
  await page.goto("https://google.com");

});

