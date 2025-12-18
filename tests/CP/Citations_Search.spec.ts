import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  test.setTimeout(500000);
  await page.setViewportSize({ width: 1920, height: 1080 });

  // ---------------- LOGIN ----------------
  await page.goto("https://courtprocessingqa.arms.app/");
  await page.locator(".form-control").fill("harsh.zalavadia11712@gmail.com");
  await page.locator(".button").click();
  await page.locator(".form-control").fill("Admin#123");
  await page.locator(".button").click();

  // ---------------- NAVIGATION ----------------
  await page.getByRole('link', { name: 'Citation list' }).click();
  await page.getByRole('button', { name: 'FILTER' }).click();
  await page.getByRole('textbox', { name: 'CITATION NO'}).fill('20255852025673');


  // ---------------- DATE PICKER FUNCTION ----------------
  async function selectDate(page, year, month, day) {

      // 1. Open date picker
      await page.getByRole("button", { name: "Select" }).nth(1).click();

      // 2. Go to Month view
      await page.getByRole("button", { name: /Month selection/i }).click();

      // 3. Go to Year view
      await page.getByRole("button", { name: /Year selection/i }).click();

      // 4. Go to Decade view
      await page.getByRole("button", { name: /Decade selection/i }).click();


      // 5. Navigate decade correctly
      while (true) {
          const header = await page.locator(".dx-calendar-caption-button").textContent();
          const [startStr, endStr] = header.split("-");
          const start = Number(startStr.trim());
          const end   = Number(endStr.trim());

          if (year >= start && year <= end) break;

          if (year < start) {
              await page.locator(".dx-calendar-navigator-previous-view").click();
          } else {
              await page.locator(".dx-calendar-navigator-next-view").click();
          }
          await page.waitForTimeout(120);
      }

      // 6. Click decade cell containing your year
      await page.locator('.dx-calendar-cell')
          .filter({ hasText: String(year) })
          .first()
          .click();


      // 7. CLICK YEAR (THIS IS THE RIGHT WORKING SELECTOR)
      await page.getByRole('gridcell', { name: String(year), exact: true }).click();


      // 8. Open Month grid
      await page.getByLabel(new RegExp(year)).click();

      // 9. Select month
      await page.locator(".dx-calendar-view-wrapper")
          .getByText(month.substring(0, 3), { exact: false })
          .click();

      // 10. Select day
      await page.locator(".dx-calendar-cell")
          .getByText(new RegExp(`^${Number(day)}$`))
          .click();
  }


  // ---------------- CALL FUNCTION ----------------
  await selectDate(page, 2000, "March", "04");


  // ---------------- SEARCH ----------------
  await page.getByRole("button", { name: "Search" }).click();

  await page.pause();

});
