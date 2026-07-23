import { Locator, test, expect } from '@playwright/test';
test("Screenshot Test", async ({ page })=>{

   await page.goto("https://naveenautomationlabs.com/opencart/ui/carousel.html");
   //screenshot of web Page
   await page.screenshot({type:'png', path:'HomePage.png'});
    //screenshot of Element
   await page.locator('.section-header h2').first().screenshot({type:'png', path:'Element.png'});

   //attach screenshot to HTMl report
   let screenshot = await page.screenshot({ fullPage: true});
   await test.info().attach('Home page',{ body: screenshot, contentType: 'image/png'});

   //attach custom logs
   await test.info().attach('log', {
    body: 'A log test',
    contentType: 'text/plain'
   })
});