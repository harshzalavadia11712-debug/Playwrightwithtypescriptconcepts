import { test } from '@playwright/test';

/**
 * ==================================================
 * TEST CASE
 * ==================================================
 */
test('Court Processing – Select DOB using calendar UI', async ({ page }) => {

  // 1️⃣ Browser setup
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('https://courtprocessingqa.arms.app/');

  // 2️⃣ Login
  await page.locator('.form-control').click();

  await page.getByRole('textbox', { name: 'Username' })
    .fill('harsh.zalavadia11712@gmail.com');

  await page.getByRole('button', { name: 'Continue to Login' }).click();

  // await page.getByRole('textbox', {name : 'username'})


  await page.getByRole('textbox', { name: 'Password' }).fill('123456');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  // 3️⃣ Navigation
  await page.getByRole('link', { name: 'Court Cases' }).click();
  await page.getByRole('button', { name: 'NEW' }).click();
  await page.getByRole('button', { name: 'Link' }).click();

  // 4️⃣ Select date using calendar UI (MM-DD-YYYY)
  await selectDateByCalendar(page, '12-01-2000', 'DOB FROM');
  // await selectDateByCalendar(page, '12-09-2026', 'DOB TO');

  // 5️⃣ Keep browser open
  await page.pause();
});


/**
 * ==================================================
 * DATE PICKER HELPER – DEVEXTREME (UI ONLY)
 * ==================================================
 */
async function selectDateByCalendar(
  page: any,
  dateString: string,
  labelText: 'DOB FROM' | 'DOB TO'
) {
  const [month, day, year] = dateString.split('-').map(Number);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // 1️⃣ Open the date picker (STRICT + STABLE)
  await page
    .locator(`label:has-text("${labelText}")`)
    .locator('xpath=following::input[contains(@class,"dx-texteditor-input")]')
    .first()
    .click();

  // 2️⃣ Switch to MONTH view
  await page.locator('.dx-calendar-caption-button').click();

  // 3️⃣ Switch to YEAR view
  await page.locator('.dx-calendar-caption-button').click();

  // 4️⃣ Navigate decades safely
  while (true) {
    const cells = await page
      .locator('.dx-calendar-views-wrapper td')
      .allTextContents();

    const visibleYears = cells
      .map(text => Number(text))
      .filter(y => y >= 1900 && y <= 2100);

    const minYear = Math.min(...visibleYears);
    const maxYear = Math.max(...visibleYears);

    if (year >= minYear && year <= maxYear) break;

    if (year < minYear) {
      await page.locator('.dx-calendar-navigator-previous-view').click();
    } else {
      await page.locator('.dx-calendar-navigator-next-view').click();
    }
  }

  // 5️⃣ Select YEAR
  await page
    .locator('.dx-calendar-views-wrapper td', { hasText: String(year) })
    .click();

  // 6️⃣ Select MONTH
  await page
    .locator('.dx-calendar-views-wrapper td', {
      hasText: monthNames[month - 1]
    })
    .click();

  // 7️⃣ Select DAY
  await page
    .locator(
      '.dx-calendar-cell:not(.dx-calendar-other-month)',
      { hasText: String(day) }
    )
    .first()
    .click();
}



await pageXOffset.getBylabel('password').fill()
aweir page.getBylabel('pass', { exact : true} )