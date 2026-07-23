

import { Locator, Page, test } from '@playwright/test';

test("Two tab test", async ({ browser })=>{

    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://orangehrm.com/contact-sales");

  let [childwindowpage] = await Promise.all([
            context.waitForEvent('page'),
            page.getByRole('link',{name:'About Us'}).click()
    ])

    await childwindowpage.waitForLoadState();
    let allPages = context.pages();
    console.log(allPages.length);

    await childwindowpage.bringToFront();
    let childtitle = await childwindowpage.title();
    console.log(childtitle);
    childwindowpage.close();

    console.log(await page.title());

await page.pause();
});


test("multiple tab test", async ({ browser })=>{

    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://orangehrm.com/contact-sales");

    //array of links locators
    let allLinks: Locator[]  = [
        page.getByRole('link',{name:'About Us'}),
        page.getByRole('link',{name:'Contact Us'}),
        page.getByRole('link',{name:'Press Releases'}),
        page.getByRole('link',{name:'Careers'})
    ];

    let allchildTabs: Page[] = [];

    //open all child Windows
    for(let link of allLinks){

        let [childtab] = await Promise.all([
            context.waitForEvent('page'),
            link.click()
        ])
        await childtab.waitForLoadState();
        allchildTabs.push(childtab);
       //console.log(allchildTabs.length);
    };

    //got to each child Window, get title and close it.
    for(let tab of allchildTabs){
        await tab.bringToFront();
        console.log(await tab.title());
        await tab.close();
    }
    
//back to parent window
console.log('Parent window title is: ', await page.title());
console.log('Remaining pages: ', context.pages().length);

await page.pause();
});