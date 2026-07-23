
//config file is not applicable for IIFE. Only applicable for test()

import { chromium, Browser, Page, firefox, webkit } from "@playwright/test";

(async ()=>{
    //let browser: Browser = await chromium.launch({channel:'chromium', headless: false}); launches CFT
    //let browser: Browser = await chromium.launch({channel:'chrome', headless: false});
    //let browser: Browser = await chromium.launch({channel:'msedge', headless: false});
    //let browser: Browser = await chromium.launch({headless: false, 
    //                              executablePath: 'C://Users//Sandeep//AppData//Local//Programs//Opera//opera.exe'});
    
    //firefox:nightly
    //let browser: Browser = await firefox.launch({headless: false});

    //Safari:webkit
    let browser: Browser = await webkit.launch({headless: false});

    let page: Page = await browser.newPage();
    await page.goto("https://google.com");
    let title: String = await page.title();
    console.log(title);
    let url: String = page.url();
    console.log(`the url is `, url);
    browser.close();
})();