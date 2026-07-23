
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext } from '@playwright/test';

test("fillwithdelay test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
  await page.getByPlaceholder('First Name').fill("Sandeep")
  await page.getByPlaceholder('Password', {exact: true}).fill("Sandeep")
  await page.getByPlaceholder('Password Confirm', {exact: true}).fill("Sandeep")
  
  await page.pause();
});
