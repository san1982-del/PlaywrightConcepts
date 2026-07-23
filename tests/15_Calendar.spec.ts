import { Locator, test } from '@playwright/test';

test("Future Date Selection test", async ({ page })=>{
await page.goto("https://seleniumpractise.blogspot.com/2016/");
await page.locator('input.hasDatepicker').click();

let ExpectedYearMonth = 'July 2028';
let ExpectedDate = '22';
let expectedMonth = ExpectedYearMonth.split(" ");
    switch (expectedMonth[0]) {
    case 'January':
        if(ExpectedDate >'31' ||  ExpectedDate <= '0'){
            console.log("Pass the correct date")
             return;
        }break;

    case 'July':
    if(ExpectedDate >'31' ||  ExpectedDate <= '0'){
        console.log("Pass the correct date")
            return;
    }break;
            
    default:
        console.log("Pass the correct Month");
        return;
}

while(true){

    let ActualMonth = await page.locator('span.ui-datepicker-month').innerText();
    let ActualYear = await page.locator('span.ui-datepicker-year').innerText();
    //let ActualYearMonth = ActualYear+" "+ActualMonth;
    let ActualYearMonth = `${ActualMonth?.trim()} ${ActualYear?.trim()}`;
    console.log(ActualYearMonth);

    if(ExpectedYearMonth.trim() == ActualYearMonth.trim()){
        //select the date
        await page.getByRole('link', { name:  ExpectedDate, exact: true }).click();
        break;
    }
    
    await page.locator('a.ui-datepicker-next').click();
}

await page.pause();

});