import {test,expect} from '@playwright/test';

test('Add compaire list to Build your Computer Product',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    //Click the compaire Button

    await page.locator("(//button[@title='Add to compare list'][normalize-space()='Add to compare list'])[1]").click();

    await page.waitForTimeout(4000);

    await page.screenshot({path:'tests/Screenshots/'+Date.now()+'Full Page.png',fullPage:true})

    await page.waitForTimeout(3000);

   //npx playwright test AddtoCompaireListFunctionTest.spec.js --project chromium --headed
})


test('Add compaire list to MacBook Product',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    //Click the compaire Button

    await page.locator("(//button[@title='Add to compare list'][normalize-space()='Add to compare list'])[2]").click();

    await page.waitForTimeout(4000);

    await page.screenshot({path:'tests/Screenshots/'+Date.now()+'Full Page.png',fullPage:true})

    await page.waitForTimeout(3000);

   //npx playwright test AddtoCompaireListFunctionTest.spec.js --project chromium --headed
});

test('Add compaire list to HTC Phone Product',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    //Click the compaire Button

    await page.locator("(//button[@title='Add to compare list'][normalize-space()='Add to compare list'])[3]").click();

    await page.waitForTimeout(4000);

    await page.screenshot({path:'tests/Screenshots/'+Date.now()+'Full Page.png',fullPage:true})

    await page.waitForTimeout(3000);

   //npx playwright test AddtoCompaireListFunctionTest.spec.js --project chromium --headed
});

test.only('Add compaire list to Gift card Product',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    //Click the compaire Button

    await page.locator("(//button[@title='Add to compare list'][normalize-space()='Add to compare list'])[4]").click();

    await page.waitForTimeout(4000);

    await page.screenshot({path:'tests/Screenshots/'+Date.now()+'Full Page.png',fullPage:true})

    await page.waitForTimeout(3000);

   //npx playwright test AddtoCompaireListFunctionTest.spec.js --project chromium --headed
});