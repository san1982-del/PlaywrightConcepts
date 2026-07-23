import { test } from '@playwright/test';

test("JS Alert test", async ({ page })=>{
//create listener

//1- Alert -- just accept it..
//dialog is representing JS popup
page.on('dialog', async(dialog)=>{
if(dialog.type() === 'alert'){
 console.log(dialog.message());
  await dialog.accept();
}
});


//2- Confirm -- just accept it..
page.on('dialog', async(popup)=>{
if(popup.type() === 'confirm'){
console.log(popup.message());
  await popup.accept();
  //await popup.dismiss();
}
});

//3- Prompt -- 
page.on('dialog', async(popup)=>{
if(popup.type() === 'prompt'){
  console.log(popup.message());
  await popup.accept('Alert Test'); //click ok
}
});

  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  await page.getByRole('button',{name:'Click for JS Alert'}).click();
    await page.getByRole('button',{name:'Click for JS Confirm'}).click();
      await page.getByRole('button',{name:'Click for JS Prompt'}).click();

  await page.pause();
});

