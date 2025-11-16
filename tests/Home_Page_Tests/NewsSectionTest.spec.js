import {test,expect} from '@playwright/test';

test('Verify that click About nopCommerce news work properly',async({page})=>{

    await page.goto('https://demo.nopcommerce.com/')

    await page.waitForTimeout(3000);

    await page.locator("//a[@href='/about-nopcommerce'][normalize-space()='details']").click();

    await page.waitForTimeout(3000)

    const pageTopic = await page.locator("//h1[.='About nopCommerce']").textContent();

    expect(pageTopic).toBe("About nopCommerce");
});

//npx playwright test NewsSectionTest.spec.js --project chromium --headed