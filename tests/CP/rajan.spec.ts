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
  await page.locator(".form-control").fill("Admin#123");
  await page.locator(".button").click();
  await page.locator('[aria-label="Court Cases"]').click();
  await page.getByRole('button', { name: 'New'}).click();

  await page.locator('.btn-group').first().click();  /// next button is disabled. 
  
  await page.getByRole('button', { name: 'Link'}).click();
  await new Promise(resolve=> setTimeout(resolve,3500));
  


// -------------------- Working - Calender - Date Picker code-------------------------------------------------------------------------

  
  /*const year="2000"
  const month="March"
  const date="04"


   await page.getByRole('button', { name: 'Select' }).nth(1).click();
  await page.getByRole('button', { name: 'November 2025. Month selection' }).click();
  await page.getByRole('button', { name: 'Year selection' }).click();
  await page.getByRole('button', { name: '-2029. Decade selection' }).click();
  await page.getByText('- 2009').first().click();
  await page.getByText('2000').nth(1).click();
  await page.getByLabel('January 2000').getByText('Jan').click();
  await page.getByText('1', { exact: true }).nth(2).click();
  await page.getByRole('button', { name: 'Search' }).click();*/

  
/*const year = 2050;
const month = "March";
const date = "04";

// 1️⃣ OPEN DATE PICKER
await page.getByRole('button', { name: 'Select' }).nth(1).click();

// 2️⃣ GO TO MONTH VIEW
await page.getByRole('button', { name: /Month selection/i }).click();

// 3️⃣ GO TO YEAR VIEW
await page.getByRole('button', { name: /Year selection/i }).click();

// 4️⃣ GO TO DECADE VIEW (click year header again)
await page.getByRole('button', { name: '-2029. Decade selection' }).click();
 
// ============================================
// ⬇️ MAIN LOGIC — NAVIGATE TO CORRECT DECADE
// ============================================
while (true) {
    // Locate the decade header
const header = page.getByText('- 2009').first();

// Wait until it is visible
await header.waitFor();

// Now read the text
const headerText = await header.textContent();

// Optionally click it
await header.click();

    const match = headerText?.match(/(\d{4})\D+(\d{4})/);
    if (!match) throw new Error("Cannot read decade header!");

    const startDecade = parseInt(match[1]);
    const endDecade = parseInt(match[2]);

    // is the desired year inside this 100-year block?
    if (year >= startDecade && year <= endDecade) break;

    if (year < startDecade) {
        await page.locator('button[aria-label="Previous month"]').click();
    } else {
        const header = page.locator('button[aria-label="Next month"]').first();

        // Wait until it is visible
         await header.waitFor();

       // Now read the text
        const headerText = await header.textContent();

       // Optionally click it
        await header.click();
         
      
       // await page.locator('button[aria-label="Next month"]').click();
    }
}*/


  const year = 2050;
  const month = 'March';
  const date = '04';

  // 1️⃣ OPEN DATE PICKER
  await page.getByRole('button', { name: 'Select' }).nth(1).click();

  // 2️⃣ GO TO MONTH VIEW
  await page.getByRole('button', { name: /Month selection/i }).click();

  // 3️⃣ GO TO YEAR VIEW
  await page.getByRole('button', { name: /Year selection/i }).click();

  // 4️⃣ GO TO DECADE VIEW
  await page.getByRole('button', { name: /Decade selection/i }).click();

  // ======================================================
  // ⬇️ FIND CORRECT DECADE AND NAVIGATE PROPERLY
  // ======================================================
  while (true) {
    // Locate the decade header (update selector if needed)
    const header = page.locator('.decade-header'); // Replace with actual selector
    await header.waitFor();

    const headerText = await header.textContent();
    if (!headerText) throw new Error('Cannot read decade header');

    // Example: "2040 – 2049"
    const match = headerText.match(/(\d{4}).+?(\d{4})/);
    if (!match) throw new Error('Cannot parse decade header');

    const startDecade = parseInt(match[1]);
    const endDecade = parseInt(match[2]);

    if (year >= startDecade && year <= endDecade) {
      break; // Target year is inside this decade
    }

    if (year < startDecade) {
      // Move backward
      await page.locator('button[aria-label="Previous"]').click();
    } else {
      // Move forward
      await page.locator('button[aria-label="Next"]').click();
    }
  }

  // ======================================================
  // ⬇️ SELECT YEAR
  // ======================================================
  await page.getByRole('button', { name: String(year) }).click();

  // ======================================================
  // ⬇️ SELECT MONTH
  // ======================================================
  await page.getByRole('button', { name: month }).click();

  // ======================================================
  // ⬇️ SELECT DATE
  // ======================================================
  await page.getByRole('button', { name: new RegExp(`^${date}$`) }).click();



/*const year = 2050;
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


  await new Promise(resolve=> setTimeout(resolve,2000));
  await page.pause();

})
