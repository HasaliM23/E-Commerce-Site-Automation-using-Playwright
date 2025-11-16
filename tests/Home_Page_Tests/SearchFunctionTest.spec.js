import{test, expect} from '@playwright/test';

test('Search Functionality Works Properly', async ({page}) => {

    await page.goto('https://demo.nopcommerce.com/');

    //Locate the search bar, enter a product name, and submit the search

    await page.locator("//input[@aria-label='Search store']").fill("Apple MacBook");

    //Press Enter to submit the search

    await page.locator("//button[.='Search']").click();

    await page.waitForTimeout(5000);





});


