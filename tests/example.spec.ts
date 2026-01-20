import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

await pageXOffset.getByRole('link', { name: 'GitHub repository' }).click();


test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

// test ('homepage title', async ({ page }) => {
//   await page.goto('https://the-internet.herokuapp.com/');
//   await expect(page).toHaveTitle('the Internet');
// });       

// test('successful login', async ({page})=> {
//   await page.goto('https://the-internet.herokuapp.com/login');
//   await page.getByRole('link', { name: 'Form Authentication' }).click();
// });
