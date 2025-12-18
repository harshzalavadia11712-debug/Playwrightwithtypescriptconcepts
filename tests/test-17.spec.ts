import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://courtprocessingqa.arms.app/');
  await page.getByRole('textbox', { name: 'School/Work Email' }).click();
  await page.getByRole('textbox', { name: 'School/Work Email' }).fill('harsh.zalavadia11712@gmail.com');
  await page.getByRole('button', { name: 'Continue to Login' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Admin#123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('link', { name: 'Citation list' }).click();
  await page.getByRole('button', { name: 'IMPORT CITATION' }).click();
  await page.getByRole('row', { name: '20255852025625   130 Traffic' }).getByLabel('More actions with a menu').click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.getByRole('menuitem', { name: 'CREATE COURT CASE' }).click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.getByRole('button', { name: 'YES!' }).click();
  await page.pause();
});