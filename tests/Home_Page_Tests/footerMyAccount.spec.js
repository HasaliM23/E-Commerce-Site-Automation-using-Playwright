import {test,expect} from '@playwright/test';

test("Verify Search link works",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Search']").click();

    await page.waitForTimeout(4000);
});

test("Verify Order link works",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Log in']").click();

    //Fill the login form

    await page.locator("//input[@class='email']").fill("test90@gmail.com");

    await page.locator("//input[@id='Password']").fill("demo123");

    //Submit the login form

    await page.locator("//button[.='Log in']").click();

    await page.waitForTimeout(4000);


    await page.locator("//a[.='Orders']").click();

    await page.waitForTimeout(4000);
});

test("Verify Addresses link works",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Log in']").click();

    //Fill the login form

    await page.locator("//input[@class='email']").fill("test90@gmail.com");

    await page.locator("//input[@id='Password']").fill("demo123");

    //Submit the login form

    await page.locator("//button[.='Log in']").click();

    await page.waitForTimeout(4000);


    await page.locator("//a[.='Addresses']").click();

    await page.waitForTimeout(4000);
});


test("Verify Shopping Cart link works",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Log in']").click();

    //Fill the login form

    await page.locator("//input[@class='email']").fill("test90@gmail.com");

    await page.locator("//input[@id='Password']").fill("demo123");

    //Submit the login form

    await page.locator("//button[.='Log in']").click();

    await page.waitForTimeout(4000);


    await page.locator("//a[.='Shopping cart']").click();

    await page.waitForTimeout(4000);
});

test("Verify Wishlist link works",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Log in']").click();

    //Fill the login form

    await page.locator("//input[@class='email']").fill("test90@gmail.com");

    await page.locator("//input[@id='Password']").fill("demo123");

    //Submit the login form

    await page.locator("//button[.='Log in']").click();

    await page.waitForTimeout(4000);


    await page.locator("//a[.='Wishlist']").click();

    await page.waitForTimeout(4000);
});

test.only("Verify vendor link works",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//a[.='Log in']").click();

    //Fill the login form

    await page.locator("//input[@class='email']").fill("test90@gmail.com");

    await page.locator("//input[@id='Password']").fill("demo123");

    //Submit the login form

    await page.locator("//button[.='Log in']").click();

    await page.waitForTimeout(4000);


    await page.locator("//a[.='Apply for vendor account']").click();

    await page.waitForTimeout(4000);
});

//npx playwright test footerMyAccount.spec.js --project chromium --headed 