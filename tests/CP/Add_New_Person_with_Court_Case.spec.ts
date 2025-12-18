import {expect, test} from "@playwright/test"

// test("Create with Employee(Happy path only)", async({page})
test('your test', async ({ page }: { page: import('@playwright/test').Page })=>{
  
  test.setTimeout(50000);
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("https://courtprocessingqa.arms.app/");
  await page.locator(".form-control").click();

  await page.locator(".form-control").click();
  await page.locator(".form-control").fill("harsh.zalavadia11712@gmail.com");
  await page.locator(".button").click();
  await page.locator(".form-control").click();
  await page.locator(".form-control").fill("Admin#123");
  await page.locator(".button").click();
  await page.locator('[aria-label="Court Cases"]').click();
  await page.getByRole('button', { name: 'New'}).click();

  await page.locator('.btn-group').first().click();  /// next button is disabled. 
  
  await page.getByRole('button', { name: 'Link'}).click();
 
  await page.getByRole('button', { name: 'Add New & Link' }).click();  

  
// ----------------------------------------------- Validation -----------------------------------------------------------------------  
   await page.getByRole('button', { name: 'Save' }).click();

// ---------------------------------------------------------------------------------------------------------------------------
  await page.locator('input[name="lastName"]').click();
  await page.locator('input[name="lastName"]').fill('Patel');

  await page.locator('input[name="firstName"]').click();
  await page.locator('input[name="firstName"]').fill('Harshbhaiii');

  await page.locator('input[name="middleName"]').click();
  await page.locator('input[name="middleName"]').fill('Patel');

  await page.locator('input[name="emailId"]').click();
  await page.locator('input[name="emailId"]').fill('Patel@gmail.com');

  await page.getByRole('combobox', { name: 'Race' }).click();
  await page.locator('text=American Indian or Alaskan Native - AIAN').click();

  await page.getByRole('combobox', { name: 'Sex' }).click();
  await page.locator('text=Male - Male').click();

  await page.getByRole('textbox', { name: 'Primary phone'}).click();
  await page.getByRole('textbox', {name: 'Primary Phone'}).fill('9888888888');
  
  await page.getByRole('button', { name: 'Save' }).click(); 


  await page.getByRole('gridcell', { name: 'Patel, Harsh' }).first().click();
  // await page.getByRole('gridcell', { name: '11/12/1997' }).click();
  // await page.getByRole('gridcell', { name: 'DEFGTDGBDF' }).click(); 
  await page.getByRole('button', { name: 'LINK', exact: true }).click();
   await page.getByRole('button', { name: 'Next'}).click();  


//------------------------------------------------------Add Plaintiff --------------------------------------------------------------
  await page.getByLabel('Employee', { exact: true }).click();
  await page.locator('span').filter({ hasText: 'Link'}).nth(1).click();
   // await page.locator('input[name="employeeIdNumber"]').click(); ------------ NOt working this filter as of now in UI
   // await page.locator('input[name="employeeIdNumber"]').fill('10020');

  await page.locator('input[name="lastName"]').click();
  await page.locator('input[name="lastName"]').fill("bhow");
  
  
  await page.locator('input[name="firstName"]').click();
  await page.locator('input[name="firstName"]').fill("ketan");

  await page.locator('input[name="middleName"]').click();
  await page.locator('input[name="middleName"]').fill("M");

  await page.locator('input[name="emailId"]').click();
  await page.locator('input[name="emailId"]').fill('KETANBHOW123@YOPMAIL.COM');

  await page.getByRole('combobox', { name: 'DOB From' }).click();
  await page.getByRole('combobox', { name: 'DOB From' }).fill('05/30/1997');

  await page.getByRole('combobox', { name: 'DOB TO' }).click();
  await page.getByRole('combobox', { name: 'DOB TO' }).fill('12/01/2025');

  // await page.getByRole('combobox', { name: 'CALL#' }).click();
  // await page.getByRole('combobox', { name: 'CALL#' }).fill('4564504545');
  
  await page.getByRole('button', { name: 'Search' }).click();  // search bur
  await new Promise(resolve=> setTimeout(resolve,1500));

   await page.locator('tr:has-text("10020")').click();
   await page.getByRole('button', { name: 'LINK', exact: true }).click();

  await page.getByRole('button', { name: 'Next'}).click(); 
  await new Promise(resolve=> setTimeout(resolve,3000));
//------------------------------------------------------Add Court Case --------------------------------------------------------------------

 /* await page.getByRole('combobox', { name: 'Court Type' }).click();
 // Step 3: Select a specific option (e.g., CIRCUIT - CIRCUIT)
  await page.locator('.dx-item-content', { hasText: 'CIRCUIT - CIRCUIT' }).click();
  await new Promise(resolve=> setTimeout(resolve,3000));
  await page.getByRole('combobox', { name: 'Case Type' }).click();
  await page.locator('.dx-item-content', { hasText: 'CITATION - CITATION' }).click();
  await new Promise(resolve=> setTimeout(resolve,3000));
  await page.getByRole('combobox', { name: 'Presiding Judge' }).click();
  await page.getByRole('option', { name: 'BOND , JAMES (PRECEDING JUDGE)' }).click();
  await new Promise(resolve=> setTimeout(resolve,3000));

  // Click the Prosecutor dropdown
await page.getByRole('combobox', { name: 'Prosecutor *' }).click();

// Wait until the option appears (just to be safe)
await expect(page.getByRole('option', { name: 'JONY, PROSECUTOR' })).toBeVisible({ timeout: 5000 });

// Click the desired option
await page.getByRole('option', { name: 'JONY, PROSECUTOR' }).click();


  await page.locator('Span').filter({ hasText: 'Save'}).nth(0).click();*/
  

// ------------------------------------------

// ------------------------------------------------------------------------

 await page.getByRole('combobox', { name: 'Court Type' }).click();
  // Step 3: Select a specific option (e.g., CIRCUIT - CIRCUIT)
  await page.locator('.dx-item-content', { hasText: 'CIRCUIT - CIRCUIT' }).click();
  await page.getByRole('combobox', { name: 'Case Type' }).click();
  await page.locator('.dx-item-content', { hasText: 'CITATION - CITATION' }).click();
  await page.getByRole('combobox', { name: 'Presiding Judge' }).click();
  await page.getByRole('option', { name: 'BOND , JAMES (PRECEDING JUDGE)' }).click();
  // await page.locator('.dx-item-content', { hasText: 'BOND,JAMES(PRECEDING JUDGE)' }).click();


  // Click the Prosecutor dropdown
await page.getByRole('combobox', { name: 'Prosecutor *' }).click();

// Wait until the option appears (just to be safe)
await expect(page.getByRole('option', { name: 'JONY, PROSECUTOR' })).toBeVisible({ timeout: 5000 });

// Click the desired option
await page.getByRole('option', { name: 'JONY, PROSECUTOR' }).click();


  //await page.getByRole('combobox', { name: 'Prosecutor' }).click();
 // await page.getByRole('option', { name : 'JONY,PROSECUTOR' }).click();
  await page.locator('Span').filter({ hasText: 'Save'}).nth(0).click();
  // await page.locator('span').filter({ hasText: 'Person' }).nth(1).click();
  await new Promise(resolve=> setTimeout(resolve,2000));
  await page.pause();

})
