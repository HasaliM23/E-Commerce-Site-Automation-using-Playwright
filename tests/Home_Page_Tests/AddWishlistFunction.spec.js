import {test,expect} from '@playwright/test';

test("Add wishlist to Build your computer Product",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("(//button[@title='Add to wishlist'][normalize-space()='Add to wishlist'])[1]").click();

    //Select the details

    await page.locator("//select[@id='product_attribute_2']").selectOption("4")
    
    await page.waitForTimeout(2000);

    await page.locator("//input[@id='product_attribute_3_7']").check();

    await page.locator("//input[@id='product_attribute_4_9']").check();

    await page.locator("//input[@id='product_attribute_5_10']").uncheck();

    await page.locator("//input[@id='product_attribute_5_11']").check();

    await page.waitForTimeout(2000);

    await page.locator("//button[.='Add to cart']").click();

    await page.waitForTimeout(2000);
});


test("Add wishlist to MacBook Product",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("(//button[@title='Add to wishlist'][normalize-space()='Add to wishlist'])[2]").click();

    await page.waitForTimeout(3000);


    await page.locator("//button[@id='add-to-cart-button-4']").click();

    await page.waitForTimeout(2000);
});


test.only("Add wishlist to HTC Phone Product",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("(//button[@title='Add to wishlist'][normalize-space()='Add to wishlist'])[3]").click();

    await page.waitForTimeout(3000);


});
//npx playwright test AddWishlistFunction.spec.js --project chromium --headed

