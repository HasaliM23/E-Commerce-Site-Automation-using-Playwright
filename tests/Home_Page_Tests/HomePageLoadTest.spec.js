import {test, expect} from '@playwright/test';

test('Verify Home Page Loads Successfully', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');


    //Assertion: Verify that the title contains "Shop"

    await expect(page).toHaveTitle('nopCommerce demo store. Home page title');


});