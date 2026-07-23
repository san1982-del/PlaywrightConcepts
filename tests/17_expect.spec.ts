
import { test, expect, Page, Locator } from '@playwright/test';

test("expect assertion test", async ({ page })=>{

  await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

  //toContain() method - Ensures that string value contains an expected substring. Comparison is case-sensitive.
  expect.soft(page.url()).toContain('account/register');
  let header = page.getByRole('heading', {name:'Register Account', level: 1});
  let firstName = page.getByRole('textbox', {name:'First Name'});
  await expect(firstName).toBeEmpty();
  await expect.soft(firstName).not.toBeEditable();
  await expect.soft(firstName).not.toBeDisabled();
  await firstName.fill('Sandeep');

  //toHaveValue() - Ensures the Locator points to an element with the given input value. You can use regular expressions for the value as well.
  expect(firstName).toHaveValue('Sandeep');

  //toBeVisible() - Ensures that Locator points to an attached and visible DOM node.
  await expect(header).toBeVisible();

  //toHaveText() - 
  await expect(header).toHaveText('Register Account')
  expect(page.locator('aside div a')).toHaveCount(13);
  await page.goto("https://naveenautomationlabs.com/opencart/ui/data-testid-page.html");
  //toHaveCount()
  await expect(page.getByTestId('country-select').locator('option')).toHaveCount(6);
  await page.getByTestId('country-select').selectOption('India');
  await expect(page.getByTestId('country-select')).toHaveValue('in');
});

test("expect assertion for attributes test", async ({ page })=>{
  await page.goto("https://naveenautomationlabs.com/opencart/ui/elementstate.html");
  await expect(page.locator('#firstname')).toHaveAttribute('type', 'text');
  await expect(page.locator('#username')).toHaveAttribute('readonly', '');
  await expect(page.locator('#firstname')).toHaveRole('textbox')
});