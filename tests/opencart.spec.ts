import { test, expect, Page, chromium, firefox, Browser, webkit } from '@playwright/test';

test.use({storageState: 'storageState.json'});

test('open cart test', async ({ page }) => {
  await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/account');

  await page.waitForTimeout(10000);
});