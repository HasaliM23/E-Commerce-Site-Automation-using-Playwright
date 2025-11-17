import {test,expect} from '@playwright/test';

test("Verify Facebook link works Properly",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Facebook']").click();

    await page.waitForTimeout(4000);
});

test("Verify Twitter(X) link works Properly",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Twitter']").click();

    await page.waitForTimeout(4000);
});

test("Verify RSS link works Properly",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='RSS']").click();

    await page.waitForTimeout(4000);
});


test("Verify Youtube link works Properly",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='YouTube']").click();

    await page.waitForTimeout(4000);
});

test.only("Verify Instagram link works Properly",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Instagram']").click();

    await page.waitForTimeout(4000);
});

