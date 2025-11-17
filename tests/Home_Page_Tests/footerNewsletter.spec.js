import {test,expect} from '@playwright/test';

test("Verify Subscribe with valid email works Properly",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//input[@id='newsletter-email']").fill("test90@gmail.com");

    await page.locator("//button[.='Subscribe']").click();

    await page.waitForTimeout(4000);
});


test("Verify that Subscribe with invalid email format",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);

    await page.locator("//input[@id='newsletter-email']").fill("test90gmail.com");

    await page.locator("//button[.='Subscribe']").click();

    await page.waitForTimeout(4000);

    const message = await page.locator("//div[@id='newsletter-result-block']").textContent();
    expect(message).toBe("Enter valid email");

    await page.waitForTimeout(3000);


});


test.only("Verify that Subscribe with empty email format",async({page})=>{


    await page.goto("https://demo.nopcommerce.com/");

    await page.waitForTimeout(3000);


    await page.locator("//button[.='Subscribe']").click();

    await page.waitForTimeout(4000);

    const message = await page.locator("//div[@id='newsletter-result-block']").textContent();
    expect(message).toBe("Enter valid email");

    await page.waitForTimeout(3000);


});