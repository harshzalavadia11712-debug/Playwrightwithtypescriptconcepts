import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  test.setTimeout(250000);

  await page.setViewportSize({ width: 1920, height: 1080 });

  // ------------------ Ticket Writer Login ------------------
  await page.goto('https://ticketwriterqa.arms.app/');
  await page.getByRole('textbox', { name: 'School/Work Email' }).fill('harsh.zalavadia11712@gmail.com');
  await page.getByRole('button', { name: 'Continue to Login' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Admin@123');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');

  // ------------------ Ticket Module -------------------------
  await page.getByRole('link', { name: 'Tickets' }).click();
  await page.getByRole('button', { name: 'NEW' }).click();
  await page.locator('div').filter({ hasText: /^TRAFFIC TICKET$/ }).nth(1).click(); //------------------------ Need to check tomorrow

  await page.getByRole('button', { name: 'Search Person' }).click();
  await page.getByRole('textbox', { name: 'FIRSTNAME' }).fill('harsh');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('button', { name: 'Select' }).nth(2).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: 'LINK' }).click();

  await page.getByRole('textbox', { name: 'LICENSE PLATE#' }).fill('AS8122');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('button', { name: 'Search' }).click();
  await page.locator('dx-button').filter({ hasText: 'Select' }).click();

  await page.getByRole('button', { name: 'Next' }).click();

  // ------------ Ticket Fields ------------
  await page.getByRole('textbox', { name: 'TICKET NO *' }).click();

  const ticketNumber = '20255852025676';  // <-- Your Ticket Number ------------------------------Need to change evertime-------------------------------

  
  await page.getByRole('textbox', { name: 'TICKET NO *' }).fill(ticketNumber);

  await page.waitForTimeout(2000);
  await page.getByRole('textbox', { name: 'LOCATION *' }).fill('20255851234984');
  await page.getByRole('textbox', { name: 'CITY *' }).fill('20255851234984');
  await page.getByRole('combobox', { name: 'ZONE CODE *' }).click();
  await page.getByText('COUNTY', { exact: true }).click();
  await page.getByRole('combobox', { name: 'ROAD TYPE *' }).click();
  await page.getByText('OTHER').click();
  await page.getByRole('textbox', { name: 'ROAD NUMBER *' }).fill('20255851234984');
  await page.getByRole('combobox', { name: 'COUNTY CODE *' }).click();
  await page.getByRole('textbox', { name: 'Intersection From' }).click();
  await page.getByRole('combobox', { name: 'STATE STATUTE *' }).click();
  await page.getByText('56-05-1590 - Traffic / Racing').click();

  await page.getByRole('button', { name: 'Next' }).click();
  await page.waitForTimeout(2000);
  await page.getByRole('button', { name: 'Submit', exact: true }).click();
  await page.locator('.dx-button-text', { hasText: 'REVIEW' }).click();   
  console.log("Ticket Submitted:", ticketNumber);
  
  // ------------------ Court Processing Module ----------------------

  await page.goto("https://courtprocessingqa.arms.app/");
  await page.locator(".form-control").click();
  await page.locator(".form-control").fill("harsh.zalavadia11712@gmail.com");
  await page.locator(".button").click();
  await page.locator(".form-control").fill("Admin#123");
  await page.locator(".button").click();
  await page.getByRole('link', { name: 'Citation list' }).click();
  await page.getByRole('button', { name: 'IMPORT CITATION' }).click();
 
  await page.waitForTimeout(110000);
  await page.reload();
  
  // ------------------------------Need to change evertime-------------------------------------------------------------------------

  await page.getByRole('row', { name: '20255852025676  130 Traffic' }).getByLabel('More actions with a menu').click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.getByRole('menuitem', { name: 'CREATE COURT CASE' }).click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.getByRole('button', { name: 'YES!' }).click();
  console.log("Court case created successfully.");
  await page.getByRole('link', { name: 'Citations' }).click();
  // await page.getByText("20255852025665").click();

  // -------------------------------------- Delete Citation --------------------------------------------------------------------
  await page.getByRole('row', { name: '20255852025676' }).getByLabel('More actions with a menu').click(); // Need to change everytime
  await page.getByRole('menuitem', { name: 'DELETE'}).click();
  await new Promise(resolve=> setTimeout(resolve,1500));
  await page.locator('.dx-button-text', { hasText: 'Yes, Confirm!' }).click();
  // await page.getByRole('button', { name: 'Yes,Confirm!' }).click();
  await new Promise(resolve=> setTimeout(resolve,2000));
  console.log("Court case deleted successfully.");
  await page.pause();

});
