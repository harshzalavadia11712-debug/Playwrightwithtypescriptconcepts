import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://courtprocessingqa.arms.app/');
  await page.getByRole('textbox', { name: 'School/Work Email' }).click();
  await page.getByRole('textbox', { name: 'School/Work Email' }).fill('harsh.zalavadia11712@gmail.com');
  await page.getByRole('button', { name: 'Continue to Login' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Admin#123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('link', { name: 'Court Cases' }).click();
  await page.getByRole('button', { name: 'NEW' }).click();
  await page.getByRole('button', { name: 'Link' }).click();
  // await page.getByRole('button', { name: 'Select' }).nth(1).click();
  
 
const targetYear = 2050;
const targetMonth = 'August';
const targetDay = '04';

// 1️⃣ OPEN DATE PICKER
await page.getByRole('button', { name: 'Select' }).nth(1).click();

// 2️⃣ OPEN MONTH VIEW
await page.getByRole('button', { name: /Month selection/i }).click();

// 3️⃣ OPEN YEAR VIEW
await page.getByRole('button', { name: /Year selection/i }).click();

// 4️⃣ OPEN DECADE VIEW
await page.getByRole('button', { name: /Decade selection/i }).click();

// ======================================================
// ⬇️ FIND TARGET DECADE & NAVIGATE
// ======================================================
const targetStart = Math.floor(targetYear / 10) * 10;
const targetEnd = targetStart + 9;
const targetRange = `${targetStart} - ${targetEnd}`;

while (true) {
  const headerCell = page.locator('td.dx-calendar-cell').first();
  await headerCell.waitFor();

  const headerText = await headerCell.getAttribute('aria-label');
  if (!headerText) throw new Error("Failed to read decade header");

  // Example headerText: "2000 - 2009"
  if (headerText === targetRange) break; // We are in the correct decade

  const currentStart = parseInt(headerText.split(' - ')[0]);

  if (targetStart < currentStart) {
    await page.locator('button[aria-label="Previous"]').click();
  } else {
    await page.locator('button[aria-label="Next"]').click();
  }
}

// 🟩 Click the decade cell exactly
await page.locator(`td[aria-label="${targetRange}"]`).click();

// ======================================================
// ⬇️ SELECT YEAR
// ======================================================
await page.getByRole('button', { name: String(targetYear) }).click();

// ======================================================
// ⬇️ SELECT MONTH
// ======================================================
await page.getByRole('button', { name: targetMonth }).click();

// ======================================================
// ⬇️ SELECT DATE
// ======================================================
await page.getByRole('button', { name: new RegExp(`^${targetDay}$`) }).click();+
});


//----------------------------------------

// await page.getByRole('button', { name: 'Year selection' }).click();
  // await page.getByRole('button', { name: '-2029. Decade selection' }).click();