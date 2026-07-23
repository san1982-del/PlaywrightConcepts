import { FrameLocator, Locator, test } from '@playwright/test';
//

//Locating svg element using getbyrole and css selector
test("SVG1 test", async ({ page })=>{
await page.goto("https://shiftsync.tricentis.com/technical-discussion-38/shift-left-performance-testing-integrating-tricentis-neoload-with-ci-pipelines-2379?tid=2379&fid=38");
await page.getByRole('button', {name:'Learn'}).locator('svg').click();

await page.pause();
});

test("SVG2 test", async ({ page })=>{
await page.goto("https://www.carwale.com/");
await page.waitForTimeout(5000);
await page.getByPlaceholder('Search').fill('kia');
await page.getByTitle('Search').locator('svg').click();

await page.pause();
});


test("SVG test", async ({ page })=>{

await page.goto("https://petdiseasealerts.org/forecast-map#/%22");
let frame: FrameLocator = page.frameLocator("[id*='map-instance']");
await page.waitForTimeout(5000);
//using xpath
let svgLocator: Locator[] = await frame.locator("//*[name()='g' and @class='region']").all();
//using CSS
//let svgLocator: Locator[] = await frame.locator("'g.region']").all();

console.log(svgLocator.length);

for(let reg of svgLocator){
    let box = await reg.boundingBox();
    let centerX = box!.x +box!.width / 2;
    let centerY = box!.y +box!.height / 2;
    await page.mouse.move(centerX,centerY);
    let stateName = await reg.getAttribute('id');
    console.log(stateName);
}
  await page.pause();
});

