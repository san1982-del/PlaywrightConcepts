import { Locator, test, expect } from '@playwright/test';

test.beforeAll(async ()=>{
    console.log('Before All - connect to DB')
});

//Runs Before each test
test.beforeEach(async ()=>{
    console.log('Before Each - Login to app')
});

//Runs Before each test
test.afterEach(async ()=>{
    console.log('After Each - Logout from app')
});

//Runs Before each test
test.afterAll(async ()=>{
    console.log('After All - Disconnect from DB')
});

test('Home Page Test', async ({  })=>{
    console.log('home page test');
});

test('cart page Test', async ({  })=>{
    console.log('cart page test');
});

test('payment page Test', async ({  })=>{
    console.log('payment page test');
});