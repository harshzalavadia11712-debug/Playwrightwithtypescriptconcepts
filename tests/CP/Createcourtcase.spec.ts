import {expect, test} from "@playwright/test"

test("Create with Employee(Happy path only)", async({page})=>{
  await page.goto("https://courtprocessingqa.arms.app/");
  await page.locator(".form-control").click();
  await page.locator(".form-control").fill("harsh.zalavadia11712@gmail.com");
  await page.locator(".button").click();
  await page.locator(".form-control").click();
  await page.locator(".form-control").fill("Admin#123");
  await page.locator(".button").click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.locator('[aria-label="Court Cases"]').click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.getByRole('button', { name: 'New'}).click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.getByRole('button', { name: 'Link'}).click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.locator('tr:has-text("sharma, rikita")').click(); // scroller 
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.getByRole('button', { name: 'LINK' }).nth(0).click(); // 2 same value hoi tyare su krvu aa. 
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.getByRole('button', { name: 'Next'}).click();  
  await new Promise(resolve=> setTimeout(resolve,3000));
  await page.locator('span').filter({ hasText: 'Employee' }).nth(1).click();
  await new Promise(resolve=> setTimeout(resolve,2000));
  await page.locator('span').filter({ hasText: 'Link'}).nth(1).click();
  await page.locator('tr:has-text("10056")').click();
  await page.getByRole('button', { name: 'Link'}).click();
  // await page.locator('span').filter({ hasText: 'Link'}).click({ timeout : 600000});
  await page.locator('Span').filter({ hasText: 'Next'}).nth(1).click();
  await new Promise(resolve=> setTimeout(resolve,2000));
  
//------------------------------------------------------Add Court Case --------------------------------------------------------------------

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
