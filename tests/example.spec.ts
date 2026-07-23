import { test, expect, Page, chromium, firefox, Browser, webkit } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});


test("google Test", async ({page})=>{

  await page.goto("https://google.com");
  let title: string = await page.title();
  console.log(title);

});

test("google Test1", async ({ browser })=>{
  let page: Page = await browser.newPage();
  await page.goto("https://google.com");
  let title: string = await page.title();
  await page.pause();
  page.url();
  console.log(title);

});

test("Browser test", async ({ })=>{

  //let browser: Browser = await chromium.launch({channel:'chrome', headless: false});
  //let browser: Browser = await firefox.launch({headless: false});
  //let browser: Browser = await webkit.launch({headless: false});
  let browser: Browser = await chromium.launch({channel:'chromium', headless: false});
  let page : Page = await browser.newPage();
  await page.goto("https://google.com");

});