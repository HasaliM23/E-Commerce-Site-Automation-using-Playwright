import {test, expect} from '@playwright/test';

test('Verify User Login Work Properly ', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');


    //click on the "Register" link in the navigation bar

    await page.locator("//a[.='Log in']").click();

    //Fill the login form

    await page.locator("//input[@class='email']").fill("test99hms@gmail.com");

    await page.locator("//input[@id='Password']").fill("Max@1234");

    //Submit the login form

    await page.locator("//button[.='Log in']").click();

    await page.waitForTimeout(5000);


});