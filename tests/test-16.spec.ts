import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://courtprocessingqa.arms.app/IdentityService/Account/Login?ReturnUrl=%2FIdentityService%2Fconnect%2Fauthorize%2Fcallback%3Fclient_id%3Dangular-client%26redirect_uri%3Dhttps%253A%252F%252Fcourtprocessingqa.arms.app%252Fsignin-callback%26response_type%3Dcode%26scope%3Dopenid%2520profile%2520courtProcessingApi%26state%3D28041e6982954ffa8b077f1133c99507%26code_challenge%3DPf33O3noZYP0zg4Nir2qlW5hH3l0BRI4CIFKiu_DUbs%26code_challenge_method%3DS256%26response_mode%3Dquery');
  await page.getByRole('textbox', { name: 'School/Work Email' }).click();
  await page.getByRole('textbox', { name: 'School/Work Email' }).fill('harsh.zalavadia11712@gmail.com');
  await page.getByRole('textbox', { name: 'School/Work Email' }).press('Enter');
  await page.getByRole('button', { name: 'Continue to Login' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Admin#123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('link', { name: 'Citation list' }).click();
  await page.getByRole('button', { name: 'IMPORT CITATION' }).click();
  await page.getByRole('row', { name: '20255852025642   130 Traffic' }).getByLabel('More actions with a menu').click();
  await page.getByRole('menuitem', { name: 'CREATE COURT CASE' }).click();
  await page.getByRole('button', { name: 'YES!' }).click();
});