import {test, expect} from '@playwright/test';

test('Submit without filling fields', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');


    //click on the "Register" link in the navigation bar

    await page.locator("//a[.='Register']").click();

    //Submit the registration form without filling any fields

    await page.locator("//button[.='Register']").click();

    await page.waitForTimeout(2000);

    

//npx playwright test UserRegistrationNegativeTests.spec.js --project chromium --headed 

    });

test('Submit with invalid email format', async ({page}) => {


     await page.goto('https://demo.nopcommerce.com/');

    // Click on the "Register" link in the navigation bar

    await page.locator("//a[.='Register']").click();

    //Fill the registration form

    await page.locator("//input[@id='FirstName']").fill("Max");

    await page.locator("//input[@id='LastName']").fill("Smith");

    await page.locator("//input[@id='Email']").fill("maxsgmail.com");

    await page.locator("//input[@id='Company']").fill("Tech Solutions");

    await page.locator("//input[@id='Password']").fill("Max@1234");

    await page.locator("//input[@id='ConfirmPassword']").fill("Max@1234");

    //Submit the registration form

    await page.locator("//button[.='Register']").click();


});

test('Submit with Too Short Password', async ({page}) => {

        await page.goto('https://demo.nopcommerce.com/');

        // Click on the "Register" link in the navigation bar

    await page.locator("//a[.='Register']").click();

    //Fill the registration form

    await page.locator("//input[@id='FirstName']").fill("Max");

    await page.locator("//input[@id='LastName']").fill("Smith");

    await page.locator("//input[@id='Email']").fill("maxs@gmail.com");

    await page.locator("//input[@id='Company']").fill("Tech Solutions");

    await page.locator("//input[@id='Password']").fill("Max1");

    await page.locator("//input[@id='ConfirmPassword']").fill("Max1");

    //Submit the registration form

    await page.locator("//button[.='Register']").click();

});


test.only('Submit with Mismatched Passwords', async ({page}) => {

        await page.goto('https://demo.nopcommerce.com/');

        // Click on the "Register" link in the navigation bar

    await page.locator("//a[.='Register']").click();

    //Fill the registration form

    await page.locator("//input[@id='FirstName']").fill("Max");

    await page.locator("//input[@id='LastName']").fill("Smith");
    

    await page.locator("//input[@id='Email']").fill("maxs@gmail.com");

    await page.locator("//input[@id='Company']").fill("Tech Solutions");

    await page.locator("//input[@id='Password']").fill("Max@1234");

    await page.locator("//input[@id='ConfirmPassword']").fill("Max1234");

    //Submit the registration form

    await page.locator("//button[.='Register']").click();


    const confirmPasswordError = page.locator("//span[@id='ConfirmPassword-error']");
    await confirmPasswordError.waitFor({ state: 'visible', timeout: 5000 });
    await expect(confirmPasswordError).toHaveText(
    "The password and confirmation password do not match."
  );


});

