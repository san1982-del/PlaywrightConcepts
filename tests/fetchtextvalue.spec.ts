
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext } from '@playwright/test';

test("fetchtextvalue test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
  await page.getByRole('textbox',{name: 'First Name'}).fill('sandeep');
  let firstnameValue = await page.getByRole('textbox',{name: 'First Name'}).inputValue();
  console.log(firstnameValue);
});
