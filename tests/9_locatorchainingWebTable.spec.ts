
import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext, Locator } from '@playwright/test';

test("locator Chaining test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
  let allLinks: Locator[] = await page.locator('#column-right').getByRole('link').all();
  for(let e of allLinks){
    console.log(await e.innerText());
  }
});


test("WebTable data test", async ({ page })=>{
    await page.goto("https://qavbox.github.io/demo/webtable");
    let age = await page.locator("#table02").locator('tr')
    .filter({hasText:'Ashton Cox'})
    .locator('td').nth(3).innerText();
    console.log(age);
});

test("Webtable user allData test", async ({ page })=>{
    await page.goto("https://qavbox.github.io/demo/webtable");
    let userData: String[] = await page.locator("#table02").locator('tr')
    .filter({hasText:'Ashton Cox'})
    .locator('td').allInnerTexts();

    for(let e of userData){
        console.log(e);
    }
});

test("Webtable row column count test", async ({ page })=>{
    await page.goto("https://qavbox.github.io/demo/webtable");
    let columnCount: number = await page.locator('#table02 th').count();
    let rowCount: number = await page.locator('#table02 tr').count();
    console.log(columnCount);
    console.log(rowCount);
});

test("cricinfo data test", async ({ page })=>{

    await page.goto("https://www.espncricinfo.com/series/ipl-2026-1510719/mumbai-indians-vs-lucknow-super-giants-47th-match-1529290/full-scorecard");
    let playerdata = await page.locator(".ci-scorecard-table").first().locator('tr')
    .filter({hasText:'Nicholas Pooran'}).first()
    .locator('td').nth(1).locator('span').last().innerText();
    console.log(playerdata);
});

test("cricinfo alldata test", async ({ page })=>{

    await page.goto("https://www.espncricinfo.com/series/ipl-2026-1510719/mumbai-indians-vs-lucknow-super-giants-47th-match-1529290/full-scorecard");
    let playerallData: String[] = await page.locator(".ci-scorecard-table").first().locator('tr')
    .filter({hasText:'Nicholas Pooran'}).first()
    .locator('td').allInnerTexts();

    for(let e of playerallData){
        console.log(e);
    }

    for(let i=2; i<playerallData.length; i++){
        console.log(playerallData[i]);
    }
    
});