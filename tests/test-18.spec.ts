import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  test.setTimeout(500000);

  await page.setViewportSize({ width: 1920, height: 1080 });

  // ------------------ Court Processing Module ----------------------

  await page.goto("https://courtprocessingqa.arms.app/");
  await page.locator(".form-control").click();
  await page.locator(".form-control").fill("harsh.zalavadia11712@gmail.com");
  await page.locator(".button").click();
  await page.locator(".form-control").fill("Admin#123");
  await page.locator(".button").click();

  await page.getByRole('link', { name: 'Citation list' }).click();
  await page.getByRole('button', { name: 'FILTER' }).click();

  // Enter citation no
  await page.getByRole('textbox', { name: 'CITATION NO' }).fill('20255852025673');


  // ---------------------- FIXED DATE PICKER ------------------------


  // ---------------------- Continue with other fields ----------------------

  await page.getByRole('textbox', { name: 'OFFICER' }).fill('nirav bhow');

  await page.getByRole('combobox', { name: 'STATUS' }).click();
  await page.getByText('Pending').click();

  await page.locator('.dx-button-text', { hasText: 'Search' }).click();

  await page.pause();

});