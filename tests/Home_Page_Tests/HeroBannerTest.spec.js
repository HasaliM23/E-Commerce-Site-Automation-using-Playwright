import {test, expect} from '@playwright/test';

test('Hero Banner works properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    //Click on the Hero Banner image

    await page.locator("//img[@src='https://demo.nopcommerce.com/images/thumbs/0000080_banner_2.webp']").click();

    await page.waitForTimeout(5000);

    //Assertion: Verify that the page topic "

    const pageTopic = await page.locator("//h1[.='Samsung Galaxy S24 256GB']").textContent();
    expect(pageTopic).toBe("Samsung Galaxy S24 256GB");
    
    await page.waitForTimeout(2000);





});