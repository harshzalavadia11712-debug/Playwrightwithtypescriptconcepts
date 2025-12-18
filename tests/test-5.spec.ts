import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://courtprocessingqa.arms.app/IdentityService/Account/Login?ReturnUrl=%2FIdentityService%2Fconnect%2Fauthorize%2Fcallback%3Fclient_id%3Dangular-client%26redirect_uri%3Dhttps%253A%252F%252Fcourtprocessingqa.arms.app%252Fsignin-callback%26response_type%3Dcode%26scope%3Dopenid%2520profile%2520courtProcessingApi%26state%3D8b526b93774545e49ad249a5f6f38dd0%26code_challenge%3D_8uziHiiP9d189CIq7Rbg0BH3oMsZxB10i6OCjKJ37E%26code_challenge_method%3DS256%26response_mode%3Dquery');
  await page.getByRole('textbox', { name: 'School/Work Email' }).click();
  await page.getByRole('textbox', { name: 'School/Work Email' }).click();
  await page.getByRole('textbox', { name: 'School/Work Email' }).fill('harsh.zalavadia11712@gmail.com');
  await page.getByRole('textbox', { name: 'School/Work Email' }).press('Enter');
  await page.getByRole('button', { name: 'Continue to Login' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Admin#123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await page.getByRole('link', { name: 'Court Cases' }).click();
  await page.getByRole('button', { name: 'NEW' }).click();
  await page.getByRole('button', { name: 'Link' }).click();
  await page.getByRole('gridcell').nth(1).click();
  await page.getByRole('button', { name: 'LINK', exact: true }).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByLabel('Person', { exact: true }).click();
  await page.getByRole('button', { name: 'Link' }).click();
  await page.getByRole('gridcell', { name: '789' }).click();
  await page.getByRole('button', { name: 'LINK', exact: true }).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('combobox', { name: 'Court Type *' }).click();
  await page.getByText('Court case is required').click();
  await page.getByText('CIRCUIT - CIRCUIT').click();
  await page.getByRole('combobox', { name: 'Case Type *' }).click();
  await page.getByText('Case type is required').click();
  await page.getByText('CITATION - CITATION').click();
  await page.getByRole('combobox', { name: 'Presiding Judge *' }).click();
  await page.getByText('Presiding Judge is required').click();
  await page.getByText('BOND , JAMES (PRECEDING JUDGE)').click();
  await page.getByRole('combobox', { name: 'Prosecutor *' }).click();
  await page.getByText('Procecutor is required').click();
  await page.getByText('JONY, PROSECUTOR').click();
  await page.getByRole('button', { name: 'Save' }).click();
});await page.getByRole('textbox', { name: 'School/Work Email' }).click();
await page.getByRole('textbox', { name: 'School/Work Email' }).fill('harsh.zalavadia11712@gmail.com');
await page.getByRole('button', { name: 'Continue to Login' }).click();
await page.getByRole('textbox', { name: 'Password' }).click();
await page.getByRole('textbox', { name: 'Password' }).fill('Admin@123');
await page.getByRole('textbox', { name: 'Password' }).press('Enter');
await page.getByRole('textbox', { name: 'Password' }).click();
await page.getByRole('textbox', { name: 'Password' }).fill('Admin#123');
await page.getByRole('textbox', { name: 'Password' }).press('Enter');
await page.getByRole('link', { name: 'Court Cases' }).click();
await page.getByRole('button', { name: 'NEW' }).click();
await page.getByRole('button', { name: 'Link' }).click();


await page.getByRole('button', { name: 'Select' }).nth(1).click();
await page.getByRole('button', { name: 'November 2025. Month selection' }).click();
await page.getByRole('button', { name: 'Year selection' }).click();
await page.getByRole('button', { name: '-2029. Decade selection' }).click();


while (true) {
  const decadeBtn = page.getByRole('button', { name: '-2029. Decade selection' });
  await decadeBtn.waitFor();

  const text = await decadeBtn.textContent();

  // 🔥 FIX: ensure match is not null
  const match = text?.match(/\d+/);
  if (!match) throw new Error("Could not find year in decade text!");

  const endYear = parseInt(match[0]);
  const startYear = endYear - 9;

  if (year >= startYear && year <= endYear) break;

  await page.getByRole('button', {
    name: year < startYear ? 'Previous decade' : 'Next decade'
  }).click();
}