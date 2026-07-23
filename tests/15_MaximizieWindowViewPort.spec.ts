import { Locator, test } from '@playwright/test';
//we can decalre below in playwirght config file as well under use
//test.use({
  //  viewport: {width:600, height:800}
//})
test("Maximize Window test", async ({ page })=>{
await page.goto("https://seleniumpractise.blogspot.com/2016/");

//preference will be given to this if we have viewport decalred at test MediaQueryListEvent;l as above
//page.setViewportSize({width: 500 , height: 600})

await page.pause();

});