import {test,expect} from '@playwright/test';

test("Filter function work properly",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/notebooks");

    await page.waitForTimeout(3000)

    await page.locator("//input[@data-option-id='9']").check();

    await page.locator("//input[@data-option-id='12']").check();


    await page.waitForTimeout(3000)


});

