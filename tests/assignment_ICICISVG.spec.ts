import { test } from '@playwright/test';

test("assignment test", async ({ page })=>{

   await page.goto("https://www.iciciprulife.com/insurance-guide/financial-planning-tools-calculators/power-compounding-calculator.html");
   let alltips = await page.locator("g.highcharts-series-group path[fill='#912A38']").all();
   //let alltips = await page.locator(".highcharts-markers .highcharts-point").all();


   for(let e of alltips){
    await e.hover();
    let box = await e.boundingBox();
    let centerx = box!.x + box!.width / 2;
    let centery = box!.y + box!.height / 2;

    await page.mouse.move(centerx,centery);
    
    let tooltiptext = await page.locator('.highcharts-tooltip').textContent();
    console.log(tooltiptext)

   }

   await page.pause();

});