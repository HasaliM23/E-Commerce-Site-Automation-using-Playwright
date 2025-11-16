import {test, expect} from '@playwright/test';

test('Verify My Account Page Load Properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    await page.locator("//a[.='Log in']").click();

    //Fill the login form

    await page.locator("//input[@class='email']").fill("test99hms@gmail.com");

    await page.locator("//input[@id='Password']").fill("Max@1234");

    //Submit the login form

    await page.locator("//button[.='Log in']").click();

    await page.waitForTimeout(2000);

    //click on the "My account" link in the navigation bar


    await page.locator("//a[@class='ico-account']").click();

    //Assertion: Verify that the page topic is "My account - Customer info"

    const pageTopic = await page.locator("//h1[.='My account - Customer info']").textContent();

    expect(pageTopic).toBe("My account - Customer info");

    await page.waitForTimeout(2000);




});