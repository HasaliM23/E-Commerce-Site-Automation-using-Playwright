import{test, expect} from '@playwright/test';

test('Wishlist Page Load Properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    //click on the "Wishlist" link in the navigation bar

    await page.locator("//a[@class='ico-wishlist']").click();


    await page.waitForTimeout(5000);

    //Assertion: Verify that the page topic is "Wishlist"

    const pageTopic = await page.locator("//h1[.='Wishlist']").textContent();

    expect(pageTopic).toBe("Wishlist");

    await page.waitForTimeout(2000);


    //D:\Website Automation Using Playwright\tests\WishlistPagTest.spec.js
});