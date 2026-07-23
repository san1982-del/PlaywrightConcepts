import { test, expect, Page, chromium, firefox, Browser, webkit } from '@playwright/test';

(async()=>{

    let browser: Browser = await chromium.launch({channel:'chrome', headless: false});
    let page: Page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    await page.getByRole('textbox', {name: 'E-mail Address'}).fill('sandeepdahiya@yahoo.com');
    await page.getByRole('textbox', {name: 'Password'}).fill('Selenium@12345');
    await page.getByRole('button', {name: 'Login'}).click();
    await page.waitForSelector("img[title='naveenopencart']");

    //beolw line will create a context and save its state in the json file
    await page.context().storageState({path:'storageState.json'});
    await browser.close();
})();