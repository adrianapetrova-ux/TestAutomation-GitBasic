import { test, expect } from '@playwright/test';

test.describe('Kazan Casino Login Regression Tests', () => {

  test.beforeEach('Kazan Casino homepage title', async ({ page }) => {
    await page.goto('https://kazancasino-stage.fsclub.tech/');

    await expect(page).toHaveTitle('Kazancasino | Play Smarter | Tüm Oyunlar');
  });   

    test('Successfull Login', async ({page})=> {
      
        const loginButton = page.locator('.user-login-button #buttonHeaderLogin');
        const iframe = page.frameLocator('#newLoginIframe');
        const userNameFieldInput = iframe.getByTestId('userName');
        const passwordFieldInput = iframe.getByTestId('password');
        const submitButton = iframe.getByTestId('login-submit-button');
        const loggedUserName = page.getByTestId('loggedUserName');

        await loginButton.click();
        await userNameFieldInput.fill('########');
        await passwordFieldInput.fill('########');
        await submitButton.click();

        await expect(loggedUserName).toBeVisible();
        await expect(loggedUserName).toHaveText('#######');
    });

    test('Unsuccessful Login - Account locked after 3 failed attempts', async ({ page }) => {

        const loginButton = page.locator('.user-login-button #buttonHeaderLogin');
        const iframe = page.frameLocator('#newLoginIframe');
        const userNameField = iframe.getByTestId('userName');
        const passwordField = iframe.getByTestId('password');
        const submitButton = iframe.getByTestId('login-submit-button');
        
        await loginButton.click();

        const maxAttempts = 3;
        for (let i = 1; i <= maxAttempts; i++) {
            await userNameField.fill('########');
            await passwordField.fill(`WrongPass${i}!`);
            await submitButton.click();
        };

        await expect(iframe.locator('div.text-on-surface-error span').last()).toBeVisible();

        const loggedUserName = page.getByTestId('loggedUserName');

        await expect(loggedUserName).not.toBeVisible();
    });

    test('Unsuccessful Login - Empty fields', async ({ page }) => {

        const loginButton = page.locator('.user-login-button #buttonHeaderLogin');
        const iframe = page.frameLocator('#newLoginIframe');
        const userNameFieldInput = iframe.getByTestId('userName');
        const passwordFieldInput = iframe.getByTestId('password');
        const submitButton = iframe.getByTestId('login-submit-button');

        await loginButton.click();
        await userNameFieldInput.fill('');
        await passwordFieldInput.fill('');
        await submitButton.click({timeout: 5000});

        await expect(iframe.getByTestId('input-userName-error')).toBeVisible();
        await expect(iframe.getByTestId('input-password-error')).toBeVisible();

        const loggedUserName = page.getByTestId('loggedUserName');

        await expect(loggedUserName).toHaveCount(0);
    });

    test('Unsuccessful Login - Incorrect credentials', async ({ page }) => {

        const loginButton = page.locator('.user-login-button #buttonHeaderLogin');
        const iframe = page.frameLocator('#newLoginIframe');
        const userNameFieldInput = iframe.getByTestId('userName');
        const passwordFieldInput = iframe.getByTestId('password');
        const submitButton = iframe.getByTestId('login-submit-button');

        await loginButton.click();
        await userNameFieldInput.fill('WrongUsername01!');
        await passwordFieldInput.fill('WrongPassword01!');
        await submitButton.click();

        await expect(iframe.locator('div.text-on-surface-error span').last()).toBeVisible();

        const loggedUserName = page.getByTestId('loggedUserName');

        await expect(loggedUserName).toHaveCount(0);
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