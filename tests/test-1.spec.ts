import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.apple.com/');
  await page.getByRole('link', { name: 'Buy, iPhone 17 Pro' }).click();
  await page.getByRole('radio', { name: 'iPhone 17 Pro 6.3-inch' }).click();
  await page.getByRole('group', { name: 'Finish. Pick your favorite.' }).click();
  await page.getByRole('group', { name: 'Finish. Pick your favorite.' }).click();
  await page.getByRole('group', { name: 'Storage. How much space do' }).click();
  await page.getByLabel('iPad', { exact: true }).click();
  await page.getByLabel('Mac').click();
  
  await page.getByLabel('Mac', { exact: true }).click();
  await page.getByRole('link', { name: 'Buy, MacBook Pro' }).click();
  await page.getByRole('tab', { name: 'M5' }).click();
  await page.getByRole('button', { name: 'Select Apple M5 chip with 10-core CPU and 10-core GPU Processor 512GB Storage' }).click();
  await page.getByRole('button', { name: 'Add to Bag' }).click();
});

