import {test, expect} from '@playwright/test';

test('Computer Link work properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    //click on the "Computers" link in the navigation bar

    await page.locator("//a[.='Computers']").click();

    await page.waitForTimeout(5000);

    //Assertion: Verify that the page topic is "Computers"

    const pageTopic = await page.locator("//h1[.='Computers']").textContent();
    expect(pageTopic).toBe("Computers");
});

test('Electronics Link work properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    //click on the "Electronics" link in the navigation bar

    await page.locator("//a[.='Electronics']").click();

    await page.waitForTimeout(5000);

    //Assertion: Verify that the page topic is "Electronics"

    const pageTopic = await page.locator("//h1[.='Electronics']").textContent();
    expect(pageTopic).toBe("Electronics");

});

test('Apparel Link work properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    //click on the "Electronics" link in the navigation bar

    await page.locator("//a[.='Apparel']").click();

    await page.waitForTimeout(5000);

    //Assertion: Verify that the page topic is "Electronics"

    const pageTopic = await page.locator("//h1[.='Apparel']").textContent();
    expect(pageTopic).toBe("Apparel");


});


test('Digital downloads Link work properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    //click on the "Digital downloads" link in the navigation bar

    await page.locator("//a[.='Digital downloads']").click();

    await page.waitForTimeout(5000);

    //Assertion: Verify that the page topic is "Digital downloads"
    const pageTopic = await page.locator("//h1[.='Digital downloads']").textContent();
    expect(pageTopic).toBe("Digital downloads");
});

test('Books Link work properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    //click on the "Books" link in the navigation bar

    await page.locator("//a[.='Books']").click();
    await page.waitForTimeout(5000);
    //Assertion: Verify that the page topic is "Books"

    const pageTopic = await page.locator("//h1[.='Books']").textContent();
    expect(pageTopic).toBe("Books");

});

test('Jewelry Link work properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    //click on the "Jewelry" link in the navigation bar
    await page.locator("//a[.='Jewelry']").click();
    await page.waitForTimeout(5000);
    //Assertion: Verify that the page topic is "Jewelry"
    const pageTopic = await page.locator("//h1[.='Jewelry']").textContent();
    expect(pageTopic).toBe("Jewelry");
});

test.only('Gift Cards Link work properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    //click on the "Gift Cards" link in the navigation bar

    await page.locator("//a[.='Gift Cards']").click();

    await page.waitForTimeout(5000);

    //Assertion: Verify that the page topic is "Gift Cards"

    const pageTopic = await page.locator("//h1[.='Gift Cards']").textContent();
    expect(pageTopic).toBe("Gift Cards");

});