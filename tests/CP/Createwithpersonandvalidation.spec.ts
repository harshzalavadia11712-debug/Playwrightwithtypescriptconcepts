import {expect, test} from "@playwright/test"

test("Create with Employee(Happy path only)", async({page})=>{
  
  
  test.setTimeout(5000000);
 await page.setViewportSize({ width: 1920, height: 1080 });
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
  await page.locator('.btn-group').first().click();  /// next button is disabled. 
  
  await page.getByRole('button', { name: 'Link'}).click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.locator('tr:has-text("abc, xyz")').click(); // scroller 
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.getByRole('button', { name: 'LINK' }).nth(0).click(); // 2 same value hoi tyare su krvu aa. 
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.getByRole('button', { name: 'Next'}).click();  
  
  await new Promise(resolve=> setTimeout(resolve,3000));
  await page.locator('span').filter({ hasText: 'Person' }).nth(1).click();
  await new Promise(resolve=> setTimeout(resolve,2000));

  
  const nextButton = page.getByRole('button', { name: 'Next' });

  // Assert that the button is disabled
  await expect(nextButton).toBeDisabled();


  await page.locator('span').filter({ hasText: 'Link'}).nth(1).click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.locator('tr:has-text("abc, xyz")').click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.getByRole('button', { name: 'LINK', exact: true }).click();
  // await page.locator('span').filter({ hasText: 'Link'}).nth(1).click();
  await page.locator('Span').filter({ hasText: 'Next'}).nth(1).click();
  await new Promise(resolve=> setTimeout(resolve,2000));
  
//------------------------------------------------------Add Court Case --------------------------------------------------------------------

 /*await page.getByRole('combobox', { name: 'Court Type' }).click();
  // Step 3: Select a specific option (e.g., CIRCUIT - CIRCUIT)
  await page.locator('.dx-item-content', { hasText: 'CIRCUIT - CIRCUIT' }).click();
  await page.getByRole('combobox', { name: 'Case Type' }).click();
  await page.locator('.dx-item-content', { hasText: 'CITATION - CITATION' }).click();
  await page.getByRole('combobox', { name: 'Presiding Judge' }).click();
  await page.getByRole('option', { name: 'BOND , JAMES (PRECEDING JUDGE)' }).click();


  // Click the Prosecutor dropdown
await page.getByRole('combobox', { name: 'Prosecutor *' }).click();

// Wait until the option appears (just to be safe)
await expect(page.getByRole('option', { name: 'JONY, PROSECUTOR' })).toBeVisible({ timeout: 5000 });

// Click the desired option
await page.getByRole('option', { name: 'JONY, PROSECUTOR' }).click();*/


  await page.locator('Span').filter({ hasText: 'Save'}).nth(0).click();
  
  // Validation messages should appear
await new Promise(resolve=> setTimeout(resolve,3000));

// Target date
const targetYear = 1997;
const targetMonth = 'August';      // Must match UI text
const targetDay = '4';

// 2. Open the year/month caption in the header
await page.getByRole('button', { name: /Month selection/i }).click();

// 3. Navigate years (DevExtreme shows decades)
while (true) {
  const yearVisible = await page.locator(`.dx-calendar-year span:text-is("${targetYear}")`).count();
  if (yearVisible > 0) break;

  // If not visible → go to previous years
  await page.getByRole('button', { name: 'Previous decade' }).click();
}

// 4. Click the target year
await page.locator(`.dx-calendar-year span:text-is("${targetYear}")`).click();

// 5. Select month
await page.locator(`.dx-calendar-month span:text-is("${targetMonth}")`).click();

// 6. Select day
await page.locator(`.dx-calendar-cell span:text-is("${targetDay}")`).click();



// await expect(page.locator('.dx-show-invalid-badge')).toHaveCount(4);


     // await page.getByRole('combobox', { name: 'Court Type' }).click();
    // await expect(page.getByText('Court Type is required')).toBeVisible();
   // await page.locator('.dx-item-content', { hasText: 'CIRCUIT - CIRCUIT' }).click();


     // await page.getByRole('combobox', { name: 'Court Type *' }).click();
    //await page.getByText('Court case is required').click();
   // await page.getByText('CIRCUIT - CIRCUIT').click();

// await expect(page.getByText('Case Type is required')).toBeVisible();
// await expect(page.getByText('Presiding Judge is required')).toBeVisible();
// await expect(page.getByText('Prosecutor is required')).toBeVisible();

 await page.getByRole('combobox', { name: 'Court Type *' }).click();

  // Validate error message appears
  await expect(page.getByText('Court type is required')).toBeVisible();

  // Select correct value
  await page.getByText('CIRCUIT - CIRCUIT', { exact: false }).click();


  // =============================
  // CASE TYPE VALIDATION
  // =============================
  await page.getByRole('combobox', { name: 'Case Type *' }).click();

  await expect(page.getByText('Case type is required')).toBeVisible();

  await page.getByText('CITATION - CITATION', { exact: false }).click();


  // =============================
  // PRESIDING JUDGE VALIDATION
  // =============================
  await page.getByRole('combobox', { name: 'Presiding Judge *' }).click();

  await expect(page.getByText('Presiding Judge is required')).toBeVisible();

  await page.getByText('BOND , JAMES (PRECEDING JUDGE)', { exact: false }).click();


  // =============================
  // PROSECUTOR VALIDATION
  // =============================
  await page.getByRole('combobox', { name: 'Prosecutor *' }).click();

  await expect(page.getByText('Prosecutor is required')).toBeVisible();

  await page.getByText('JONY, PROSECUTOR', { exact: false }).click();


  // --- Step 2: Click Save again ---
  await page.getByRole('button', { name: 'Save' }).click();

// await page.getByRole('combobox', { name: 'Court Type' }).click();
  // Step 3: Select a specific option (e.g., CIRCUIT - CIRCUIT)
// await page.locator('.dx-item-content', { hasText: 'CIRCUIT - CIRCUIT' }).click();
// await page.getByRole('combobox', { name: 'Case Type' }).click();
// await page.locator('.dx-item-content', { hasText: 'CITATION - CITATION' }).click();
// await page.getByRole('combobox', { name: 'Presiding Judge' }).click();
// await page.getByRole('option', { name: 'BOND , JAMES (PRECEDING JUDGE)' }).click();


  // Click the Prosecutor dropdown
// await page.getByRole('combobox', { name: 'Prosecutor *' }).click();

// Wait until the option appears (just to be safe)
// await expect(page.getByRole('option', { name: 'JONY, PROSECUTOR' })).toBeVisible({ timeout: 5000 });

// Click the desired option
// await page.getByRole('option', { name: 'JONY, PROSECUTOR' }).click();


//  await page.locator('Span').filter({ hasText: 'Save'}).nth(0).click();
await new Promise(resolve=> setTimeout(resolve,2000));
await page.pause();
})
