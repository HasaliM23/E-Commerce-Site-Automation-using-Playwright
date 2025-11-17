import {test,expect} from '@playwright/test'

test("Verify that Computer Page load properly",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    //click the computer link in nav bar

    await page.locator("//a[.='Computers']").click();

    await page.waitForTimeout(3000);



})