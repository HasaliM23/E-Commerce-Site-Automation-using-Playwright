import {test, expect} from '@playwright/test';

test('Verify that click the Apple MacBook Pro image',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/notebooks");

    await page.waitForTimeout(3000);

    //Click the Macbook Image

    await page.locator("//img[@src='https://demo.nopcommerce.com/images/thumbs/0000024_apple-macbook-pro_415.jpeg']").click();

    await page.waitForTimeout(3000);

    const pageTopic = await page.locator("//h1[.='Apple MacBook Pro']").textContent();

    expect(pageTopic).toBe("Apple MacBook Pro");

    
});


test('Verify that add to cart Apple MacBook Pro ',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/notebooks");

    await page.waitForTimeout(3000);

    //Click the Macbook add to cart

    await page.locator("(//button[@type='button'][normalize-space()='Add to cart'])[1]").click();

    await page.waitForTimeout(3000);


    await page.locator("(//button[@id='add-to-cart-button-4'])[1]").click();

    await page.waitForTimeout(3000);


});

test.only('Verify that compare list Apple MacBook Pro ',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/notebooks");

    await page.waitForTimeout(3000);

    //Click the Macbook add to cart

    await page.locator("(//button[@title='Add to compare list'][normalize-space()='Add to compare list'])[1]").click();

    await page.waitForTimeout(3000);


});