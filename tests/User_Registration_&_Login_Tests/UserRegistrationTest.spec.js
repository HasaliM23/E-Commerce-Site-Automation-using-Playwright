import {test, expect} from '@playwright/test';

test('User Registration Work Properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    // Click on the "Register" link in the navigation bar

    await page.locator("//a[.='Register']").click();

    //Fill the registration form

    await page.locator("//input[@id='gender-male']").check();

    await page.locator("//input[@id='FirstName']").fill("Max");

    await page.locator("//input[@id='LastName']").fill("Smith");

    await page.locator("//input[@id='Email']").fill("test99hms@gmail.com");

    await page.locator("//input[@id='Company']").fill("Tech Solutions");

    await page.locator("//input[@id='Password']").fill("Max@1234");

    await page.locator("//input[@id='ConfirmPassword']").fill("Max@1234");

    //Submit the registration form

    await page.locator("//button[.='Register']").click();




    



});