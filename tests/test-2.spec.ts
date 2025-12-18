import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://courtprocessingqa.arms.app/IdentityService/Account/Login?ReturnUrl=%2FIdentityService%2Fconnect%2Fauthorize%2Fcallback%3Fclient_id%3Dangular-client%26redirect_uri%3Dhttps%253A%252F%252Fcourtprocessingqa.arms.app%252Fsignin-callback%26response_type%3Dcode%26scope%3Dopenid%2520profile%2520courtProcessingApi%26state%3D6e71ea9db02d4f1f9728f729af66df36%26code_challenge%3Dmzbmeo9gnm7QU9Fh9ftyfDp0x4CPooFq_0C_l8pbXXI%26code_challenge_method%3DS256%26response_mode%3Dquery');
  await page.getByRole('textbox', { name: 'School/Work Email' }).click();
  await page.goto('https://courtprocessingqa.arms.app/IdentityService/Account/Login');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Admin#123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('link', { name: 'Court Cases' }).click();
  await page.getByRole('button', { name: 'NEW' }).click();
  await page.getByRole('button', { name: 'Link' }).click();
  await page.getByRole('gridcell', { name: 'rathod, mukesh B' }).click();
  await page.getByRole('button', { name: 'LINK', exact: true }).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByLabel('Employee', { exact: true }).click();
  await page.getByRole('button', { name: 'Link' }).click();
  await page.getByRole('gridcell', { name: 'ZALAVADIA, HARSH DH' }).click();
  await page.getByRole('button', { name: 'LINK' }).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('combobox', { name: 'Court Type *' }).click();
});