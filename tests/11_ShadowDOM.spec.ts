import { test } from '@playwright/test';

test("Single Shadow DOM test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
  await page.getByRole("button", {name:'Click Me'}).click();
  await page.pause();
});

test("Shadow DOM Form test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
  await page.getByPlaceholder("Enter username").fill('Sandeep');
  await page.getByPlaceholder("Enter email").fill('Sandeep@yahoo.com');
  await page.getByPlaceholder("Tell us about yourself...").fill('Sandeep123456');
  await page.getByRole("button", {name:'Submit'}).click();
  await page.pause();
});

test("Two Level Nested Shadow DOM test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
  await page.getByPlaceholder("Type inside nested shadow...").fill('Sandeep');

  await page.pause();
});

