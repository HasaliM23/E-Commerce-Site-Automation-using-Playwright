import {test,expect} from '@playwright/test';

test("Verify Search link works",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Search']").click();

    await page.waitForTimeout(4000);
});

test.only("Verify News link works",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='News']").click();

    await page.waitForTimeout(4000);
});