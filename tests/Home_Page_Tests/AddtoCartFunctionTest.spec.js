import { test , expect} from "@playwright/test";

test("Verify that add to cart build your own computer category", async ({ page }) => {

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);


    //Click Add to cart button of build your own computer product

    await page.locator("(//button[@type='button'][normalize-space()='Add to cart'])[1]").click();


    //Select the Processor

    await page.locator("(//select[@id='product_attribute_1'])[1]").selectOption("1");
    await page.waitForTimeout(2000);

    //Select the RAM

    await page.locator("//select[@id='product_attribute_2']").selectOption("5");

    await page.waitForTimeout(2000);

    //Select the HDD
    await page.locator("//input[@id='product_attribute_3_7']").check();

    await page.waitForTimeout(2000);

    //Select the OS

    await page.locator("//input[@id='product_attribute_4_9']").check();

    await page.waitForTimeout(2000);

    //Click Software checkbox

    await page.locator("//input[@value='10']").uncheck();

    await page.waitForTimeout(2000);

    await page.locator("//input[@id='product_attribute_5_11']").check();

    await page.waitForTimeout(2000);

    //Click on Add to cart button

    await page.locator("//button[.='Add to cart']").click();

    await page.waitForTimeout(5000);
    

    await page.screenshot({path:'tests/Screenshots/'+Date.now()+'Full Page.png',fullPage:true})

    await page.waitForTimeout(3000);

});


test('Verify that add to cart Apple MacBook Pro category',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    //Click Add to cart button of Apple MacBook Pro product

    await page.locator("(//button[@type='button'][normalize-space()='Add to cart'])[2]").click();

    await page.waitForTimeout(2000);

    //Click Add to cart Button

    await page.locator("//button[@class='button-1 add-to-cart-button']").click();

    await page.waitForTimeout(5000);

    await page.screenshot({path:'tests/Screenshots/'+Date.now()+'Full Page.png',fullPage:true})

    await page.waitForTimeout(3000);
});

test('Verify that add to cart HTC Phone category',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    //Click Add to cart button of HTC Phone product


    await page.locator("(//button[@type='button'][normalize-space()='Add to cart'])[3]").click();

    await page.waitForTimeout(2000);



});

test.only('Verify that add to cart Gift Card category',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    //Click Add to cart button of Gift Cards product


    await page.locator("(//button[@type='button'][normalize-space()='Add to cart'])[4]").click();

    await page.waitForTimeout(2000);

    //Fill the gift card Details

    await page.locator("//input[@class='recipient-name']").fill("Akesh");

    await page.locator("//input[@class='recipient-email']").fill("akesh@gmail.com");

    await page.locator("//input[@class='sender-name']").fill("Avish");

    await page.locator("//input[@class='sender-email']").fill("avish@gmail.com");

    await page.locator("//textarea[@class='message']").fill("For Your Birthday Gift");

    await page.waitForTimeout(3000);

    await page.locator("//button[@class='button-1 add-to-cart-button']").click();

    await page.waitForTimeout(3000);

    await page.screenshot({path:'tests/Screenshots/'+Date.now()+'Full Page.png',fullPage:true})

    await page.waitForTimeout(3000);







})





//npx playwright test AddtoCartFunctionTest.spec.js --project chromium --headed