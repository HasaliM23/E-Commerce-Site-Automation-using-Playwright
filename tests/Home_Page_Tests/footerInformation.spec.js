import {test,expect} from '@playwright/test';

test("Verify Sitemap link works",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Sitemap']").click();

    await page.waitForTimeout(4000);
});

test("Verify Shipping & returns link works",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Shipping & returns']").click();

    await page.waitForTimeout(4000);
});

test("Verify Privacy notice link works",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Privacy notice']").click();

    await page.waitForTimeout(4000);
});

test("Verify Conditions of Use link works",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Conditions of Use']").click();

    await page.waitForTimeout(4000);
});

test("Verify About us link works",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='About us']").click();

    await page.waitForTimeout(4000);
});


test.only("Verify Contact us link works",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Contact us']").click();

    await page.waitForTimeout(4000);
});




