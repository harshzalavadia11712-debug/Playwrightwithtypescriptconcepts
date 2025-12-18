import { test, expect } from '@playwright/test';

// =========================
// 1️⃣ SELECT DATE FUNCTION
// =========================
async function selectDate(page: any, dateString: string, pickerIndex = 1) {

  // mm-dd-yyyy
  const [month, day, year] = dateString.split("-").map(Number);

  const monthNames = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
  ];
  const targetMonth = monthNames[month - 1];

  // Open correct date picker
  await page.getByRole("button", { name: "Select" }).nth(pickerIndex - 1).click();

  // Month view
 //  await page.getByRole("button", { name: /Month selection/i }).click();
  await page.getByRole('button', { name: 'Select' }).nth(1).click();

  // Year view
  // await page.getByRole("button", { name: /Year selection/i }).click();
  await page.getByRole('button', { name: /Year selection/i }).click();
  await page.waitForTimeout(1000);
  
  // Navigate to required YEAR
  await navigateToYear(page, year);

  // Click the year
  await page.getByRole("button", { name: String(year) }).click();

  // Select MONTH
  await page.getByLabel(`${targetMonth} ${year}`).click();

  // Select DAY
  await page.getByText(String(day), { exact: true }).click();
}


// =========================
// 2️⃣ YEAR NAVIGATION FUNCTION
// =========================
async function navigateToYear(page: any, year: number) {
  const target = page.getByRole("button", { name: String(year) });

  for (let i = 0; i < 60; i++) {
      if (await target.count() > 0) return;

      // detect any previous/next button that exists
      const prev = page.locator('button[aria-label*="Previous"], button[title="Previous"], .MuiPickersArrowSwitcher-button >> nth=0');
      const next = page.locator('button[aria-label*="Next"], button[title="Next"], .MuiPickersArrowSwitcher-button >> nth=1');

      if (await prev.count() > 0 && year < 2020) {
          await prev.click();
          await page.waitForTimeout(150);
          continue;
      }

      if (await next.count() > 0) {
          await next.click();
          await page.waitForTimeout(150);
          continue;
      }
  }

  throw new Error("Unable to find target year: " + year);
}


// =========================
// 3️⃣ MAIN TEST
// =========================
test('test', async ({ page }) => {

  await page.goto("https://courtprocessingqa.arms.app/");
  await page.locator(".form-control").click();
  await page.getByRole('textbox', { name: 'School/Work Email' }).fill('harsh.zalavadia11712@gmail.com');
  await page.getByRole('button', { name: 'Continue to Login' }).click();

  await page.getByRole('textbox', { name: 'Password' }).fill('123456');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  await page.getByRole('link', { name: 'Court Cases' }).click();
  await page.getByRole('button', { name: 'NEW' }).click();
  await page.getByRole('button', { name: 'Link' }).click();


  // ⭐ CALLING FUNCTION HERE (NOW IT IS DEFINED ABOVE)
  await selectDate(page, "12-01-2000", 1);  
  // await selectDate(page, "03-04-2050", 2);  

});