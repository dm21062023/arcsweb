import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
 await page.goto('https://web.dev.arcs.m-s-g.com/DevMain-ARCSWebUI_2');
  await page.locator('html').click();
  await page.goto('https://web.dev.arcs.m-s-g.com/DevMain-ARCSWebUI_2');
  await page.getByTestId('userId-textinput').click();
  await page.getByTestId('userId-textinput').fill('dmadhbhavi@m-s-g.com');
  await page.getByTestId('password-passwordInput').click();
  await page.getByTestId('password-passwordInput').fill('Admin@1234');
  await page.getByTestId('login-submit-button').click();
  await page.getByText('Select location...').click();
  await page.getByText('All Locations').click();
  await page.getByTestId('location-submit-button').click();
  await page.goto('https://web.dev.arcs.m-s-g.com/DevMain-ARCSWebUI_2/create-study');
  await page.goto('https://web.dev.arcs.m-s-g.com/DevMain-ARCSWebUI_2/indepth-interview/');
  });
});