import { test, expect, Page, chromium, firefox, Browser, webkit, BrowserContext, Locator } from '@playwright/test';


//If tag is not select

//Whenever we see the select tag as the HTML tag , then we will use playwright native feature
//Select tag will always come with option tags.

test("selectDropDown test", async ({ page })=>{

  await page.goto("https://orangehrm.com/contact-sales");

   await page.getByRole('combobox',{name:'Country'}).selectOption('India');//direct value
  
  await page.getByRole('combobox',{name:'Country'}).selectOption({label:'Andorra'});//label behaves like visible text

  await page.waitForTimeout(3000);
  await page.getByRole('combobox',{name:'Country'}).selectOption({value:'Argentina'});//value is for the value attribute

  await page.waitForTimeout(3000);
  await page.getByRole('combobox',{name:'Country'}).selectOption({index: 10});//index number

  let currvalue = await page.getByRole('combobox',{name:'Country'}).inputValue();
  console.log(currvalue);

  await page.pause();
});

test("multivalueselect test", async ({ page })=>{

  await page.goto("https://selenium08.blogspot.com/2019/11/dropdown.html");
  await page.locator('[name="Month"]').selectOption(["January", "February", "May"])

  await page.pause();
});




test("Non Select DropDown test", async ({ page })=>{

  await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");

  await selectChoice(page, ['choice 1', 'choice 2', 'choice 3'])
  await page.pause();
});

async function selectChoice(page: Page, choice: String[]): Promise<void>{
  await page.locator('#justAnInputBox').click();
  for(let e of choice){
  await page.locator('span.comboTreeItemTitle').filter({hasText: `${e}`}).first().click();

}}

test("Non Select DropDown selectalltest", async ({ page })=>{

  await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");
   await page.locator('#justAnInputBox').click();
   let allchoices: Locator[] =  await page.locator('input[type = "checkbox"]').all();
  await selectallChoice(allchoices)
  await page.pause();
});

async function selectallChoice(choice: Locator[]): Promise<void>{

  for(let i=0;i<15;i++){
  await choice[i].click();

}}

//Suggestion Drop Down
test("Google Search DropDown select test", async ({ page })=>{

    await page.goto("https://www.amazon.com/");
    await page.locator('#twotabsearchtextbox').fill('MacBook Pro');
    await page.getByRole('row').filter({hasText:'macbook pro'}).first().click();

    await page.pause();


})


