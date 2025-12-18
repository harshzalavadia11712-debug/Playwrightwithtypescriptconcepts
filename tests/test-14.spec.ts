import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("https://courtprocessingqa.arms.app/");
  await page.locator(".form-control").click();

  await page.getByRole('textbox', { name: 'Username' }).fill('harsh.zalavadia11712@gmail.com');
  await page.getByRole('button', { name: 'Continue to Login' }).click();

  await page.getByRole('textbox', { name: 'Password' }).fill('123456');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  await page.getByRole('link', { name: 'Court Cases' }).click();
  await page.getByRole('button', { name: 'NEW' }).click();
  await page.getByRole('button', { name: 'Link' }).click();

  // ⭐ No need to manually click Select here
  // await page.getByRole('button', { name: 'Select' }).nth(1).click();

  // ⭐ Your target dates
  // await selectDate(page, "12-01-2000", 1);   // First date picker
  // await selectDate(page, "12-09-2026", 2);   // Second date picker

  // await page.getByRole('button', { name: 'Search' }).click();

});  // ✅ Correct: closing test block HERE

export async function selectDate(
  page: any,
  dateString: string,
  pickerIndex: number = 0 // 0 = first date picker
) {
  // Expected format: MM-DD-YYYY
  const [month, day, year] = dateString.split("-").map(Number);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // 1️⃣ Open the date picker
  await page.locator('button[aria-label="Choose date"]').nth(pickerIndex).click();

  // 2️⃣ Switch to Year selection view
  await page.locator('button[aria-label="calendar view switch"]').click();

  // 3️⃣ Navigate to target year (handles past & future)
  while (true) {
    const years = await page.locator('.MuiPickersYear-root').allTextContents();

    if (years.includes(String(year))) break;

    const firstYear = Number(years[0]);
    const lastYear = Number(years[years.length - 1]);

    if (year < firstYear) {
      await page.locator('button[title="Previous month"]').click();
    } else if (year > lastYear) {
      await page.locator('button[title="Next month"]').click();
    }
  }

  // Select year
  await page.locator('.MuiPickersYear-root', { hasText: String(year) }).click();

  // 4️⃣ Select month
  await page.locator(`button[aria-label="${monthNames[month - 1]} ${year}"]`).click();

  // 5️⃣ Select day (avoid disabled & outside month dates)
  await page.locator(`.MuiPickersDay-root:not(.Mui-disabled):not(.MuiPickersDay-dayOutsideMonth)`).filter({ hasText: String(day) }).first().click();

  await page.pause();
}
