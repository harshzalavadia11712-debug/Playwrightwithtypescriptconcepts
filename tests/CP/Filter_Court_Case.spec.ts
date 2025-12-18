import {expect, test} from "@playwright/test"

// test("Create with Employee(Happy path only)", async({page})
test('your test', async ({ page }: { page: import('@playwright/test').Page })=>{
  
  test.setTimeout(50000);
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
  await page.locator('span:has-text("FILTER")').click();
  await page.getByRole('combobox', { name: 'Court Type' }).click();
  await page.locator('.dx-item-content', { hasText: 'CIRCUIT - CIRCUIT' }).click();
  await page.getByRole('combobox', { name: 'Case Type' }).click();
  await page.locator('.dx-item-content', { hasText: 'CITATION - CITATION' }).click();
  await page.getByRole('combobox', { name: 'Court Status' }).click();
  await page.locator('.dx-item-content', { hasText: 'Appealed - A' }).click();
  await page.getByRole('combobox', { name: 'Presiding Judge' }).click();
  await page.locator('.dx-item-content', { hasText: 'Shah, Meet' }).click();
  await page.getByRole('button', { name: 'Search' }).click();
  await page.pause();
})