import { test, expect } from '@playwright/test';
test.describe('Kazan Casino Login Smoke Tests', () => {

  test.beforeEach('Kazan Casino homepage title', async ({ page }) => {
    await page.goto('https://kazancasino-stage.fsclub.tech/');
    await expect(page).toHaveTitle('Kazancasino | Play Smarter | Tüm Oyunlar');
  });   

    test('login in kazancasino', async ({page})=> {

        const loginButton = page.locator('.user-login-button #buttonHeaderLogin');
        const iframe = page.frameLocator('#newLoginIframe');
        const userNameFieldInput = iframe.getByTestId('userName');
        const passwordFieldInput = iframe.getByTestId('password');
        const submitButton = iframe.getByTestId('login-submit-button');

        await loginButton.click();
        await userNameFieldInput.fill('######');
        await passwordFieldInput.fill('########');
        await submitButton.click();

        const loggedUserName = page.getByTestId('loggedUserName');

        await expect(loggedUserName).toBeVisible();
        await expect(loggedUserName).toHaveText('#########');
    });

    test('Close login modal', async ({page})=> {

        const loginButton = page.locator('.user-login-button #buttonHeaderLogin');
        const iframe = page.frameLocator('#newLoginIframe');
        const closeButton = iframe.getByTestId('login-close-button');

        await loginButton.click();
        await closeButton.click();
        
        await expect(closeButton).not.toBeVisible();
    });
});