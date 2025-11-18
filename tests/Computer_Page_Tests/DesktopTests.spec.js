import {test,expect} from '@playwright/test'

test("Verify that click the build computer image",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/computers");

    await page.waitForTimeout(3000);


    await page.locator("//img[@src='https://demo.nopcommerce.com/images/thumbs/0000002_desktops_450.jpeg']").click();

    await page.waitForTimeout(2000);

    await page.locator("//img[@src='https://demo.nopcommerce.com/images/thumbs/0000020_build-your-own-computer_415.jpeg']").click();


    await page.waitForTimeout(3000);


});

test("Verify that Add to cart Function",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/desktops");

    await page.waitForTimeout(3000);


    await page.locator("(//button[@type='button'][normalize-space()='Add to cart'])[1]").click();

    await page.waitForTimeout(1000);

    //Select the features

    await page.locator("//select[@id='product_attribute_2']").selectOption("4");
    await page.waitForTimeout(1000);

    await page.locator("//input[@id='product_attribute_3_7']").check();
    await page.waitForTimeout(1000);

    await page.locator("//input[@id='product_attribute_4_9']").check();
    await page.waitForTimeout(1000);

    await page.locator("//input[@id='product_attribute_5_10']").uncheck();
    await page.waitForTimeout(1000);

    await page.locator("//input[@id='product_attribute_5_11']").check();
    await page.waitForTimeout(1000);

    await page.locator("//button[@id='add-to-cart-button-1']").click();

    await page.waitForTimeout(3000);


});

test("Verify that Compare Function",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/desktops");

    await page.waitForTimeout(3000);


    await page.locator("(//button[@title='Add to compare list'][normalize-space()='Add to compare list'])[1]").click();

    await page.waitForTimeout(3000);


});

test("Verify that wishlist Function",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/desktops");

    await page.waitForTimeout(3000);


    await page.locator("(//button[@title='Add to wishlist'][normalize-space()='Add to wishlist'])[1]").click();

    await page.waitForTimeout(3000);

    //Select the features

    await page.locator("//select[@id='product_attribute_2']").selectOption("4");
    await page.waitForTimeout(1000);

    await page.locator("//input[@id='product_attribute_3_7']").check();
    await page.waitForTimeout(1000);

    await page.locator("//input[@id='product_attribute_4_9']").check();
    await page.waitForTimeout(1000);

    await page.locator("//input[@id='product_attribute_5_10']").uncheck();
    await page.waitForTimeout(1000);

    await page.locator("//input[@id='product_attribute_5_11']").check();
    await page.waitForTimeout(1000);

    await page.locator("//button[@id='add-to-wishlist-button-1']").click();

    await page.waitForTimeout(3000);

});

test("Verify that click Digital Storm VANQUISH Image",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/desktops");

    await page.waitForTimeout(3000);


    await page.locator("//img[@src='https://demo.nopcommerce.com/images/thumbs/0000022_digital-storm-vanquish-custom-performance-pc_415.jpeg']").click();

    await page.waitForTimeout(3000);


});

test("Verify that Add to cart Digital Storm VANQUISH Product",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/desktops");

    await page.waitForTimeout(3000);


    await page.locator("(//button[@type='button'][normalize-space()='Add to cart'])[2]").click();

    await page.waitForTimeout(3000);


});

test("Verify that add to compare list Digital Storm VANQUISH Product",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/desktops");

    await page.waitForTimeout(3000);


    await page.locator("(//button[@title='Add to compare list'][normalize-space()='Add to compare list'])[2]").click();

    await page.waitForTimeout(3000);


});

test("Verify that add to wishlist Digital Storm VANQUISH Product",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/desktops");

    await page.waitForTimeout(3000);


    await page.locator("(//button[@title='Add to wishlist'][normalize-space()='Add to wishlist'])[2]").click();

    await page.waitForTimeout(3000);


});

test("Verify that add to cart Lenovo IdeaCentre Product",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/desktops");

    await page.waitForTimeout(3000);


    await page.locator("(//button[@type='button'][normalize-space()='Add to cart'])[3]").click();

    await page.waitForTimeout(3000);


});

test("Verify that add to compare list Lenovo IdeaCentre Product",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/desktops");

    await page.waitForTimeout(3000);


    await page.locator("(//button[@title='Add to compare list'][normalize-space()='Add to compare list'])[3]").click();

    await page.waitForTimeout(3000);


});

test("Verify that add to wishlist Lenovo IdeaCentre Product",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/desktops");

    await page.waitForTimeout(3000);


    await page.locator("(//button[@title='Add to wishlist'][normalize-space()='Add to wishlist'])[3]").click();

    await page.waitForTimeout(3000);


});