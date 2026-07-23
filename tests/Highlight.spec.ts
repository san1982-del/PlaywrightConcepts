
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext } from '@playwright/test';

test("highlight test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
  await page.getByRole('textbox', {name:'First Name'}).highlight();

  await page.pause();
});
