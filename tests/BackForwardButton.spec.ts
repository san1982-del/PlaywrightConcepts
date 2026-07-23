
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext } from '@playwright/test';

test("BackForwardButton test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
  console.log(await page.title());

  await page.goto("https://google.com");
  console.log(await page.title());
  
  await page.goBack();
  console.log(await page.title());

  await page.goForward();
  console.log(await page.title());

  await page.goBack();
  console.log(await page.title());

  //refresh page
  await page.reload();

  await page.pause();
});
