import { test } from '@playwright/test';

test("Keyboard Enter Key test", async ({ page })=>{
await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
let searchBox = page.getByRole('textbox', {name: 'Search'});
await searchBox.fill('macbook');
//press Enter
await searchBox.press('Enter');

await page.pause();
});

test("Keyboard TabSequence Key test", async ({ page })=>{
await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
let FirstName = page.getByRole('textbox', {name: 'First Name'});
await FirstName.fill('sandeep');
//press Tab
await FirstName.press('Tab');
await page.keyboard.type('Dahiya');//last name

await page.keyboard.press('Tab');
await page.keyboard.type('Dahiya@gmail.com');//email

await page.keyboard.press('Tab');
await page.keyboard.type('9988776655');//phone

await page.keyboard.press('Tab');
await page.keyboard.type('Dahiya@123');//pass

await page.keyboard.press('Tab');
await page.keyboard.type('Dahiya@123');//con passw

await page.keyboard.press('Tab');//radio button
await page.keyboard.press('Tab');//privacy policy link
await page.keyboard.press('Tab');//checkbox

await page.keyboard.press('Space');//checkbox checked

await page.keyboard.press('Enter');//press - submit the form

await page.pause();
});

test("Keyboard Copy Paste test", async ({ page })=>{
await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
let searchBox = page.getByRole('textbox', {name: 'Search'});
await searchBox.fill('macbook');
//press Enter
await searchBox.press('ControlOrMeta+A');
await searchBox.press('ControlOrMeta+C');
let FirstName = page.getByRole('textbox', {name: 'First Name'});
await FirstName.press('ControlOrMeta+V');
//hard refresh
await page.keyboard.press('ControlOrMeta+Shift+R');

//open in newtab
await page.getByRole('link', {name: 'Forgotten Password', exact:true}).click({modifiers: ['ControlOrMeta']});
await page.pause();
});