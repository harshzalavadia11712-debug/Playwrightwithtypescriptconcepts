import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://courtprocessingqa.arms.app/IdentityService/Account/Login?ReturnUrl=%2FIdentityService%2Fconnect%2Fauthorize%2Fcallback%3Fclient_id%3Dangular-client%26redirect_uri%3Dhttps%253A%252F%252Fcourtprocessingqa.arms.app%252Fsignin-callback%26response_type%3Dcode%26scope%3Dopenid%2520profile%2520courtProcessingApi%26state%3D9b41d7cfe8174ee8b3ccdde21b46f9df%26code_challenge%3D-ikPYiHozAR1r3xdsa_ZuhGPjaD3Bkc3QMuGX4ia5N0%26code_challenge_method%3DS256%26response_mode%3Dquery');
  await page.getByRole('textbox', { name: 'School/Work Email' }).click();
  await page.getByRole('textbox', { name: 'School/Work Email' }).fill('harsh.zalavadia11712@gmail.com');
  await page.getByRole('textbox', { name: 'School/Work Email' }).press('Enter');
  await page.getByRole('textbox', { name: 'School/Work Email' }).press('Enter');
  await page.getByRole('button', { name: 'Continue to Login' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Admin#123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('link', { name: 'Court Cases' }).click();
  await page.getByRole('button', { name: 'NEW' }).click();
  await page.getByRole('button', { name: 'Link' }).click();
  await page.getByRole('button', { name: 'Add New & Link' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('textbox', { name: 'LAST NAME *' }).click();
  await page.getByRole('textbox', { name: 'FIRST NAME *' }).click();
  await page.getByText('First Name is required').click();
  await page.getByRole('textbox', { name: 'FIRST NAME *' }).click();
  await page.getByRole('combobox', { name: 'RACE *' }).click();
});