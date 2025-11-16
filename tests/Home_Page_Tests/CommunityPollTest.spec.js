import {test,expect} from '@playwright/test'

test("Verify that the excellent vote works properly",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//input[@id='pollanswers-1']").check();

    await page.waitForTimeout(2000);

    await page.locator("//button[.='Vote']").click();

    await page.waitForTimeout(3000)
})

test.only("Verify that the Good vote works properly",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//input[@id='pollanswers-2']").check();

    await page.waitForTimeout(2000);

    await page.locator("//button[.='Vote']").click();

    await page.waitForTimeout(3000)
})

//npx playwright test CommunityPollTest.spec.js --project chromium --headed
