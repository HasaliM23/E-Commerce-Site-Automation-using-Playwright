import{test, expect} from '@playwright/test';

test('Cart Page Load Properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    //click on the "Shopping cart" link in the navigation bar

    await page.locator("//a[@class='ico-cart']").click();

    await page.waitForTimeout(5000);

    //Assertion: Verify that the page topic is "Shopping cart"

    const pageTopic = await page.locator("//h1[.='Shopping cart']").textContent();
    expect(pageTopic).toBe("Shopping cart");

    await page.waitForTimeout(2000);

});