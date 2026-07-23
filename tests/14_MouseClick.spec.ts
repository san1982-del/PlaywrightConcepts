import { test } from '@playwright/test';
//


test("MouseRightorContextclick test", async ({ page })=>{
await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");
await page.getByText('right click me', {exact: true}).click({button:'right'});
await page.getByText('Copy', {exact: true}).click();

await page.pause();
});


test("Menu and SubMenu handling test", async ({ page })=>{
await page.goto("https://spicejet.com/");

await page.getByText('Add-ons', {exact: true}).hover();

await page.pause();
});

test("Level 2 Menu and SubMenu handling test", async ({ page })=>{
await page.goto("https://bigbasket.com/");

await page.getByText('Shop by', {exact: true}).nth(1).click();
page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Beverages' }).hover();
page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Tea' }).hover();
page.locator('[id="headlessui-menu-items-:R15d956:"]').getByRole('link', { name: 'Green Tea' }).click();


await page.pause();
});

//drag and drop 
//https://jqueryui.com/resources/demos/droppable/default.html