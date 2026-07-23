
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext } from '@playwright/test';

test("image locator test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
  await page.getByRole('img', {name: 'naveenopencart'}).highlight();
  await page.getByAltText('naveenopencart').highlight();
  
  await page.pause();
});
