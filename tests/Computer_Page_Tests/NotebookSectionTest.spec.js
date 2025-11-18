import {test,expect} from '@playwright/test'

test("Verify that Desktop Page load properly",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/computers");

    await page.waitForTimeout(3000);


    await page.locator("//img[@src='https://demo.nopcommerce.com/images/thumbs/0000003_notebooks_450.jpeg']").click();

    await page.waitForTimeout(3000);

});
