import {test} from "@playwright/test"

test("Practice of locator method",async({ page }) => {
await page.goto("https://www.saucedemo.com/")
await page.locator('[data-test="username"]').fill('standard_user');
// await page.locator('.input_error').fill('standard_user');  // Xpath Syntax.
await page.locator('input#password').fill('secret_sauce')          // 2nd option CSS Selector
await page.locator(`.submit-button`).click(); 

//await page.locator(//div[@data-test='inventory-item-name']).click();
await page.locator('text=Sauce Labs Backpack').click() 
await new Promise(resolve => setTimeout(resolve, 2000));  // this delay in between to action. simplest way to imply.
await page.locator("id=add-to-cart").click(); 
await new Promise(resolve => setTimeout(resolve, 4000)); 
//await page.locator("id=remove").click(); 
await page.locator("text=remove").click();  
await page.pause();                

// Css class selector
//await page.locator("input[value=Login]").click();
//await page.locator('#login-button').click();

})

//input[@name='user-name']

// button#btn_secondary or .btn_secondary
// #remove
// text=remove 
// id=remove
// //button[@id='remove']

test("locator with options", async({page})=>{
 await page.goto("https://www.saucedemo.com/");
 await page.locator(".form_group", { has: page.locator("input#user-name")}).click() // form_group = for value of div which has two value for any locator and has introduce because it will find specific locator.
 await page.locator(".form_group", { has: page.locator("input#user-name")}).pressSequentially("standard_user");
 await new Promise(resolve => setTimeout(resolve,2500));
  
 await page.locator(".form_group", { hasNot: page.locator("input#user-name")}).click();
 await page.locator(".form_group", { hasNot: page.locator("input#user-name")}).pressSequentially("secret_sauce");
 await new Promise(resolve => setTimeout(resolve,2500));
 await page.locator("#login-button").click();

 await page.locator("//a", {hasText: "Sauce Labs Backpack"})
 await page.locator(".inventory_item_name", {hasNotText : /Sauce.*/}).click();
 await new Promise(resolve => setTimeout(resolve,2500));

await page.locator("id=add-to-cart").click(); 
await new Promise(resolve => setTimeout(resolve, 4000)); 
//await page.locator("id=remove").click(); 
//await page.locator("text=remove").click();  

await page.locator(".shopping_cart_link").click();
await page.locator(".btn_action").click();

await page.locator("input#first-name").click();
await page.locator("input#first-name").fill("Harsh");

await page.locator("input#last-name").click();
await page.locator("input#last-name").fill("Zalavadia");
await page.locator("id#postalCode").click();
await page.locator("id#postalCode").fill("380005");
// await expect(page).toHaveURL("https://courtprocessingqa.arms.app/create-court-case")

await page.pause();       


})


// test.only("Practice of locator method",async({ page }) => { >>> It will run specific that testcase only. 

//  await page.locator(".form_group", { has: page.locator("input#user-name")}).click();