import {test,expect} from '@playwright/test';

test('Verify that click About nopCommerce news work properly',async({page})=>{

    await page.goto('https://demo.nopcommerce.com/')

    await page.waitForTimeout(3000);

    await page.locator("//a[@href='/about-nopcommerce'][normalize-space()='details']").click();

    await page.waitForTimeout(3000)

    const pageTopic = await page.locator("//h1[.='About nopCommerce']").textContent();

    expect(pageTopic).toBe("About nopCommerce");
});

test('Verify that click nopCommerce new release work properly',async({page})=>{

    await page.goto('https://demo.nopcommerce.com/')

    await page.waitForTimeout(3000);

    await page.locator("//a[@href='/nopcommerce-new-release'][normalize-space()='details']").click();

    await page.waitForTimeout(3000)

    const pageTopic = await page.locator("//h1[.='nopCommerce new release!']").textContent();

    expect(pageTopic).toBe("nopCommerce new release!");
});

test('Verify that click New online store is open! work properly',async({page})=>{

    await page.goto('https://demo.nopcommerce.com/')

    await page.waitForTimeout(3000);

    await page.locator("(//a[@href='/new-online-store-is-open'][normalize-space()='details'])[1]").click();

    await page.waitForTimeout(3000)

    const pageTopic = await page.locator("//h1[.='New online store is open!']").textContent();

    expect(pageTopic).toBe("New online store is open!");
});

test.only('Verify that click View News Archive link work properly and open the News Page',async({page})=>{

    await page.goto('https://demo.nopcommerce.com/')

    await page.waitForTimeout(3000);

    await page.locator("//a[.='View News Archive']").click();

    await page.waitForTimeout(3000)

    const pageTopic = await page.locator("//h1[.='News']").textContent();

    expect(pageTopic).toBe("News");
});




//npx playwright test NewsSectionTest.spec.js --project chromium --headed

