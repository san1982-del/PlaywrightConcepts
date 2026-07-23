
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext } from '@playwright/test';

test("fillwithdelay test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
  await page.getByRole('textbox', {name:'First Name'}).pressSequentially("sandeep dahiya", {delay:1000});

  await page.pause();
});
