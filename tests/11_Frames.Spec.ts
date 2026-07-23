

import { FrameLocator, test } from '@playwright/test';

test("iFrame element test", async ({ page })=>{

   await page.goto("https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/");
    await page.getByTitle('Vehicle-Registration-Forms-and-Examples').click();
    let frameLocator: FrameLocator = page.frameLocator('#frame-one748593425');
    
    frameLocator.getByRole('textbox',{name:'Proposal title *'}).fill('proposal');
    frameLocator.getByRole('textbox',{name:'Location'}).fill('bangalore')

    await page.pause();

});

//https://www.londonfreelance.org/courses/frames/index.html --- for frames

//https://www.dezlearn.com/nested-iframes-example/ ---- for nested iframes

//setTimeout(()=>{debugger},3000)



test("Nested iFrame element test", async ({ page })=>{

   await page.goto("https://www.dezlearn.com/nested-iframes-example/");
    let frameLocator1: FrameLocator = page.frameLocator('#parent_iframe');
    let frameLocator2: FrameLocator = frameLocator1.frameLocator('#iframe1');
    
    frameLocator1.getByRole('button',{name:'click Here'}).click();
    frameLocator2.getByRole('button',{name:'click Here'}).click();

    await page.pause();

});
