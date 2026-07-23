import { test } from '@playwright/test';

test("assignment test", async ({ page })=>{

   await page.goto("https://magupdate.co.uk/magazine-subscription/phrr");
   await page.getByRole('radio',{name:' I do not wish to receive FREE copies of HR Magazine regularly.'}).click();
   await page.getByPlaceholder('Title', {exact:true}).fill('Mr.');
   await page.getByRole('textbox', {name:'Initials'}).fill('SD');
   await page.getByPlaceholder('Forename', {exact:true}).fill('Sandeep');
   await page.getByPlaceholder('Surname', {exact:true}).fill('Dahiya');
   await page.getByPlaceholder('Internal Routing Code', {exact:true}).fill('XYZ');
   await page.getByPlaceholder('Direct Email', {exact:true}).fill('sandeepdahiya@yahoo.com');
   await page.getByPlaceholder('Direct Telephone', {exact:true}).fill('765-243-9988');
   await page.getByPlaceholder('Job Title', {exact:true}).fill('Engineer');
   await page.getByPlaceholder('Company Name', {exact:true}).fill('ACD');
   await page.getByPlaceholder('Address Line 1', {exact:true}).fill('98 fiddlers drive');
   await page.getByPlaceholder('Address Line 2', {exact:true}).fill('unit 9');
   await page.getByPlaceholder('Address Line 3', {exact:true}).fill('basement');
   await page.getByPlaceholder('Town / City', {exact:true}).fill('London');
   await page.getByPlaceholder('County / State', {exact:true}).fill('ON');
   await page.locator('#Contact_CountryCode').selectOption('Canada');
   await page.getByPlaceholder('Postcode / Zipcode', {exact:true}).fill('N6H 0C5');
   await page.getByPlaceholder('Company Telephone Number', {exact:true}).fill('765-543-9988');
   await page.getByPlaceholder('Company Website', {exact:true}).fill('https://www.magupdate.co.uk/magazine-subscription/phrr');
   await page.locator('#Question-100034').selectOption('Paper');
   await page.locator('#Question-758').selectOption('Finance Director');
   await page.locator('#Question-875').fill('Automotive');
   await page.locator('#Question-759').selectOption('Manufacturing');
   await page.locator('#Question-876').fill('Auto');
   await page.getByLabel('Employee Engagement').click();
   await page.getByLabel('Global Mobility').click();
   await page.getByLabel('Recruitment').click();
   await page.locator('#Question-874').fill('100');
   await page.locator('#Question-762').selectOption('5-9');
   await page.locator('#Question-763').selectOption('£100,000-£499,999');
   await page.locator('#Question-639').fill('SA');

  await page.pause();
});