import { test , expect} from "@playwright/test";

test("Verify build your own computer category card functionality", async ({ page }) => {

    await page.goto("https://demo.nopcommerce.com/");

    //Click build your own computer product

    await page.locator("//img[@src='https://demo.nopcommerce.com/images/thumbs/0000020_build-your-own-computer_415.jpeg']").click();

    await page.waitForTimeout(5000);

    //Assertion: Verify that the product name is "Build your own computer"

    const productName = await page.locator("//h1[.='Build your own computer']").textContent();
    expect(productName).toBe("Build your own computer");

    });

test("Verify Apple MacBook Pro category card functionality", async ({ page }) => {

await page.goto("https://demo.nopcommerce.com/");

//Click Apple MacBook Pro product

await page.locator("//img[@alt='Picture of Apple MacBook Pro']").click();

await page.waitForTimeout(5000);

//Assertion: Verify that the product name is "Apple MacBook Pro"

const productName = await page.locator("//h1[.='Apple MacBook Pro']").textContent();
expect(productName).toBe("Apple MacBook Pro");


});

test("Verify HTC smartphone category card functionality", async ({ page }) => {

await page.goto("https://demo.nopcommerce.com/");

//Click HTC Phone product

await page.locator("//img[@alt='Picture of HTC smartphone']").click();

await page.waitForTimeout(5000);

//Assertion: Verify that the product name is "HTC Phone"

const productName = await page.locator("//h1[.='HTC smartphone']").textContent();
expect(productName).toBe("HTC smartphone");


});

test.only("Verify Gift Card category card functionality", async ({ page }) => {

await page.goto("https://demo.nopcommerce.com/");

//ClickGift Card product

await page.locator("//img[@alt='Picture of $25 Virtual Gift Card']").click();

await page.waitForTimeout(5000);

//Assertion: Verify that the product name is "Gift Card"

const productName = await page.locator("//h1[.='$25 Virtual Gift Card']").textContent();
expect(productName).toBe("$25 Virtual Gift Card");


});
