import {expect, test} from "@playwright/test"

// test("Create with Employee(Happy path only)", async({page})
test('your test', async ({ page }: { page: import('@playwright/test').Page })=>{
  
  // await page.waitForTimeout(500000);
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("https://courtprocessingqa.arms.app/");
  await page.locator(".form-control").click();

  await page.locator(".form-control").click();
  await page.locator(".form-control").fill("harsh.zalavadia11712@gmail.com");
  await page.locator(".button").click();
  await page.locator(".form-control").click();
  await page.locator(".form-control").fill("123456");
  await page.locator(".button").click();
  await page.locator('[aria-label="Court Cases"]').click();
  await page.getByRole('button', { name: 'New'}).click();

  await page.locator('.btn-group').first().click();  /// next button is disabled. 
  
  await page.getByRole('button', { name: 'Link'}).click();
  await new Promise(resolve=> setTimeout(resolve,3500));
  
  
  // upload a file

// await page.setInputFiles('#fileUpload', 'test.pdf');

  // take screenshots
// await page.screenshot({ path: 'screenshot.png' });

// -------------------- Working - Calender - Date Picker code-------------------------------------------------------------------------

  
  /*const year="2000"
  const month="March"
  const date="04"*/


  /* await page.getByRole('button', { name: 'Select' }).nth(1).click();
  await page.getByRole('button', { name: 'November 2025. Month selection' }).click();
  await page.getByRole('button', { name: 'Year selection' }).click();
  await page.getByRole('button', { name: '-2029. Decade selection' }).click();
  await page.getByText('- 2009').first().click();
  await page.getByText('2000').nth(1).click();
  await page.getByLabel('January 2000').getByText('Jan').click();
  await page.getByText('1', { exact: true }).nth(2).click();
  await page.getByRole('button', { name: 'Search' }).click();*/

  
const year = 2050;
const month = "March";
const day = "04";

// 1️⃣ Open date picker
await page.getByRole('button', { name: 'Select' }).nth(1).click();

// 2️⃣ Month view
await page.getByRole('button', { name: /Month selection/i }).click();

// 3️⃣ Year view
await page.getByRole('button', { name: /Year selection/i }).click();

// ⭐ Your UI ALREADY SHOWS decade view — no extra step needed!

// =========== DYNAMIC DECADE NAVIGATION ===========
while (true) {
    const header = page.locator('.MuiPickersCalendarHeader-label').first();
    const text = await header.textContent();   // e.g. "2040 – 2049"

    const match = text?.match(/(\d{4})\D+(\d{4})/);
    if (!match) throw new Error("Cannot extract decade!");

    const start = Number(match[1]);
    const end = Number(match[2]);

    if (year >= start && year <= end) break;

    if (year < start) {
        await page.locator('button[aria-label="Previous decade"]').click();
    } else {
        await page.locator('button[aria-label="Next decade"]').click();
    }
}

// =========== SELECT YEAR ===========
await page.getByRole("button", { name: String(year) }).click();

// =========== SELECT MONTH ===========
await page.getByLabel(`${month} ${year}`).click();

// =========== SELECT DATE ===========
await page.getByText(day, { exact: true }).click();


await page.pause();


/* const year = 2050;
const month = "March";
const date = "04";

// 1️⃣ OPEN DATE PICKER
await page.getByRole('button', { name: 'Select' }).nth(1).click();

// 2️⃣ GO TO MONTH VIEW
await page.getByRole('button', { name: /Month selection/i }).click();

// 3️⃣ GO TO YEAR VIEW
await page.getByRole('button', { name: /Year selection/i }).click();

// 4️⃣ GO TO DECADE VIEW
await page.getByRole('button', { name: /Decade selection/i }).click();

// ======================================================
//  ⬇️  FIND CORRECT DECADE AND NAVIGATE PROPERLY
// ======================================================
while (true) {
    // Locate the decade header
const header = page.getByText('- 2009').first();

// Wait until it is visible
await header.waitFor();

// Now read the text 
const headerText = await header.textContent();

    // Extract decade: 2000 - 2009
    const match = headerText?.match(/(\d{4}).+?(\d{4})/);
    if (!match) throw new Error("Cannot parse decade header");

    const startDecade = parseInt(match[1]);
    const endDecade = parseInt(match[2]);

    if (year >= startDecade && year <= endDecade) {
        break; // target year is inside this block
    }

    if (year < startDecade) {
        // Move backward
        await page.locator('button[aria-label="Previous month"]').click();
    } else {
        // Move forward
        // await page.locator('button[aria-label="Next month"]').click();
    }
}

// ======================================================
//  ⬇️  SELECT YEAR
// ======================================================
await page.getByRole('button', { name: String(year) }).click();

// ======================================================
//  ⬇️  SELECT MONTH
// ======================================================
await page.getByRole('button', { name: month }).click();

// ======================================================
//  ⬇️  SELECT DATE
// ======================================================
await page.getByRole('button', { name: new RegExp(`^${date}$`) }).click();*/


// ---------------------------- Enter DOB Manually----------------------------------------------------------------------

// Select DOB From
/* await page.getByRole('combobox', { name: 'DOB From' }).click();
await page.getByRole('combobox', { name: 'DOB From' }).fill('01/01/2025');

// Wait for UI stability
await page.waitForTimeout(500);

// Wait for Search button to appear
// await page.locator('.dx-button-text[title="Search"]').waitFor();
await page.getByRole('button', { name: 'Search' }).click();*/

// ---------------------------- Enter DOB Manually ---------------------------------------------------------------------
// Click Search button
// await page.locator('.dx-button-text[title="Search"]').click();

  // await page.getByRole('textbox', { name: 'Name'}).click();
  // await page.getByRole('textbox', { name: 'Name'}).fill("DH");
  // await new Promise(resolve=> setTimeout(resolve,1500));
  // await page.getByRole('button', { name: 'Select' }).nth(1).click(); -//  Click on date pickers.
  
  

/*const year="2000"
const month="March"
const date="04"

await page.locator('span.dx-button-text', { hasText: 'November 2025' }).click();

while(true)
{
   const currentYear = await page.locator('span.dx-button-text', { hasText: 'November 2025' }).click();
   const currentMonth = await page.locator('span.dx-button-text', { hasText: 'November 2025' }).click();

   if(currentYear == year && currentMonth==month)
   {
     break;
   }
     await page.getByRole('button', { name: 'Previous month' }).click();
      // await page.waitForTimeout(5000);
}


 /* await page.locator('tr:has-text("abc, xyz")').click(); // scroller 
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
  await new Promise(resolve=> setTimeout(resolve,2000));*/

  
  await page.locator('input[name="fullName"]').click();
  await page.locator('input[name="fullName"]').fill("savan");

  
  
  await page.locator('input[name="drivingLicense"]').click();
  await page.locator('input[name="drivingLicense"]').fill("121");


  await page.getByRole('combobox', { name: 'DOB From' }).click();
  await page.getByRole('combobox', { name: 'DOB From' }).fill('01/01/1997');

  await page.getByRole('combobox', { name: 'DOB TO' }).click();
  await page.getByRole('combobox', { name: 'DOB TO' }).fill('12/01/2025');


  await page.getByRole('button', { name: 'Search' }).click();  // search bur
  
  
  await page.getByRole('row', { name: 'BORICHA, SAVAN 11/10/1998 121' }).click(); // enter whole row values. 
  await page.getByRole('button', { name: 'LINK', exact: true }).click();
  // await page.locator(".dx-cell-focus-disabled").click();
 
  // await page.locator('span').filter({ hasText: 'Link'}).nth(1).click();
  


//------------------------------------------------------Add Plaintiff --------------------------------------------------------------
  await page.getByRole('button', { name: 'Next'}).click();  

  await page.locator('span').filter({ hasText: 'Employee' }).nth(1).click();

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
