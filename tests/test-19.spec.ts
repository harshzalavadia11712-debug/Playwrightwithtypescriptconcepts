import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://courtprocessingqa.arms.app/IdentityService/Account/Login?ReturnUrl=%2FIdentityService%2Fconnect%2Fauthorize%2Fcallback%3Fclient_id%3Dangular-client%26redirect_uri%3Dhttps%253A%252F%252Fcourtprocessingqa.arms.app%252Fsignin-callback%26response_type%3Dcode%26scope%3Dopenid%2520profile%2520courtProcessingApi%26state%3Df3e97939fba04b1d80403a2839f7580d%26code_challenge%3DW_wZfz3u4A5k1roCnAPIS0wZort5mdDZD9J-DJ2GpNI%26code_challenge_method%3DS256%26response_mode%3Dquery');
  await page.getByRole('textbox', { name: 'School/Work Email' }).click();
  await page.getByRole('textbox', { name: 'School/Work Email' }).fill('harsh.zalavadia11712@gmail.com');
  await page.getByRole('textbox', { name: 'School/Work Email' }).press('Enter');
  await page.getByRole('button', { name: 'Continue to Login' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Admin#123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('link', { name: 'Citation list' }).click();
  await page.getByRole('button', { name: 'FILTER' }).click();
  
  await page.getByRole('button', { name: 'Select' }).nth(1).click();
  await page.getByRole('button', { name: 'November 2025. Month selection' }).click();
  await page.getByRole('button', { name: 'Year selection' }).click();
  await page.getByRole('button', { name: '-2029. Decade selection' }).click();
  await page.getByText('- 1999').first().click();
  await page.getByText('1989').first().click();
  await page.getByLabel('January 1989').getByText('Jan').click();
  await page.getByText('1', { exact: true }).nth(1).click();
  await page.getByRole('button', { name: 'Select' }).nth(2).click();
  await page.getByRole('button', { name: 'November 2025. Month selection' }).click();
  await page.getByRole('button', { name: 'Year selection' }).click();
  await page.getByRole('button', { name: '-2029. Decade selection' }).click();
  await page.getByText('- 2109').first().click();
  await page.getByRole('gridcell', { name: '2101' }).click();
  await page.getByLabel('March 2101').getByText('Mar').click();
  await page.locator('.dx-calendar-cell.dx-state-hover > span').dblclick();
  await page.locator('.dx-texteditor-input-container.dx-tag-container').first().click();
  await page.getByLabel('TRAFFIC TICKET', { exact: true }).locator('div').filter({ hasText: /^TRAFFIC TICKET$/ }).click();
  await page.getByText('NON-TRAFFIC TICKET').click();
  await page.getByRole('button', { name: 'OK' }).click();
});