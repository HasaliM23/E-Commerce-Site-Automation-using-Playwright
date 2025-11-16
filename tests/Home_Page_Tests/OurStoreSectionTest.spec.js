import { test , expect} from "@playwright/test";

test("Verify Electronics category card functionality", async ({ page }) => {

    await page.goto("https://demo.nopcommerce.com/");

    //Click on the Electronic card

    await page.locator("//img[@src='https://demo.nopcommerce.com/images/thumbs/0000005_electronics_450.jpeg']").click();

    await page.waitForTimeout(5000);

    //Assertion: Verify that the page topic is "Electronics"

    const pageTopic = await page.locator("//h1[.='Electronics']").textContent();
    expect(pageTopic).toBe("Electronics");


});

test.only("Verify Apparel category card functionality", async ({ page }) => {

    await page.goto("https://demo.nopcommerce.com/");

    //Click on the Apparel card
    await page.locator("//img[@src='https://demo.nopcommerce.com/images/thumbs/0000009_apparel_450.jpeg']").click();

    await page.waitForTimeout(5000);

    //Assertion: Verify that the page topic is "Apparel"

    const pageTopic = await page.locator("//h1[.='Apparel']").textContent();
    expect(pageTopic).toBe("Apparel");

});


test("Verify Digital downloads category card functionality", async ({ page }) => {

    await page.goto("https://demo.nopcommerce.com/");

    //Click on the Digital downloads card

    await page.locator("//img[@src='https://demo.nopcommerce.com/images/thumbs/0000013_digital-downloads_450.jpeg']").click();

    await page.waitForTimeout(5000);

    //Assertion: Verify that the page topic is "Digital downloads"

    const pageTopic = await page.locator("//h1[.='Digital downloads']").textContent();
    expect(pageTopic).toBe("Digital downloads");

});