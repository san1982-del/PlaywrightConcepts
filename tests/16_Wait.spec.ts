import { expect, Locator, test } from '@playwright/test';

test("Wait test", async ({ page })=>{
await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register",{waitUntil:'load'});

await page.getByRole('textbox', {name: 'first name'}).fill('sandeep',{timeout:5000});


//await page.getByRole('heading', {name:'Register Account',level: 2} ).waitFor({timeout:5000, state:'visible'});

//expect(page.getByRole('heading', {name:'Register Account', level:2})).toHaveText('Register');

let lastName:Locator = page.locator("#input-lastname23");
console.log(lastName); //this will just print the locator. No timout or error will be applied as we r not performing any action.




await page.pause();

});