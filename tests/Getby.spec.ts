import {test} from "@playwright/test";


test("Practice of GetBy",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login");
    // test.setTimeout(60000); 
   // await page.getByLabel("Email:").fill("testcodeautomate@gmail.com");
   // await new Promise(resolve=> setTimeout(resolve,1000));

    //await page.getByLabel("Email:", {exact:true}).fill("testcodeautomate@gmail.com");
    //await new Promise(resolve=> setTimeout(resolve,1000));
    
    //await page.getByLabel("Password:").fill("testcodeautomate@gmail.com");
    
    await page.getByPlaceholder('Search store').click();
    await page.getByPlaceholder('Search store').fill('Mobile');
    await page.getByRole('button', { name:'Search'} ).click();
    test.setTimeout(60000); 
    await new Promise(resolve=> setTimeout(resolve,1000));
    await page.pause();
    
} )


