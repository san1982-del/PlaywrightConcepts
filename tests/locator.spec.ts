
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext } from '@playwright/test';

test("locator test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
  await page.getByRole('textbox', {name:'First Name'}).fill("sandeep");
  await page.getByRole('textbox', {name:'Last Name'}).fill("dahiya1");
  await page.getByRole('button', {name: 'Continue'}).click();
  page.getByRole('heading', {name: 'Register Account', level:1})
  await page.getByRole('radio', {name: 'Yes'}).click()
  await page.getByRole('checkbox').click()
  await page.pause();
await page.getByRole('checkbox', {name:'Check me!'}).click()

});
