import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext } from '@playwright/test';

test("MultiUser test", async ({ })=>{

  let browser: Browser = await chromium.launch({channel:'chrome', headless: false});
  let context1: BrowserContext = await browser.newContext();
  let context2: BrowserContext = await browser.newContext();
  let page1 : Page = await context1.newPage();
  let page2 : Page = await context2.newPage();

  await page1.goto("https://google.com");
  

});