import { Locator, test, expect } from '@playwright/test';
test("tags Test@sanity|@smoke", async ({  })=>{
    console.log("home page test")
});


test('tags Test', {tag:'@sanity'}, async ({  })=>{
    console.log('home page test');
});

//pass tag as string [] arraay
test('tag as string array Test', {tag:['@sanity', '@smoke']}, async ({  })=>{
    console.log('home page test');
});

//annotation
test('annotation Test', {tag:['@sanity', '@smoke'], 
    annotation:[
    {type: 'issue', description: 'https://jira.abc.com/BUG-123'},
    {type: 'flaky', description: 'This test is getting failed 4 out of 5 times'},
]},
async ()=>
{
    console.log("cart page test with bug 123");
});