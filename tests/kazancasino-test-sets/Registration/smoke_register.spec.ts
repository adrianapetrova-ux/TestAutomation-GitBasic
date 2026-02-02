import { test, expect } from '@playwright/test';

test.describe('Kazan Casino Registration Smoke Tests', () => {

    test.beforeEach(async ({page}) => {
        await page.goto('https://kazancasino-stage.fsclub.tech/');
        const registerButton = page.locator('.register-button-holder #buttonHeaderRegister');
        await registerButton.click();
    });

        test('Kazan Casino succesfull registration', async ({ page }) => {
            await page.goto('https://kazancasino-stage.fsclub.tech/');

            const iframe = page.frameLocator('#newRegistrationIframe');
            const emailFieldInput = iframe.getByTestId('email');
            const passwordFieldInput = iframe.getByTestId('password');
            const userNameFieldInput = iframe.getByTestId('userName'); 
            const firstNameFieldInput = iframe.getByTestId('firstName');
            const lastNameFieldInput = iframe.getByTestId('lastName');
            const dateOfBirthMonthFieldInput = iframe.getByTestId('dateOfBirth-MM');
            const dateOfBirthDayFieldInput = iframe.getByTestId('dateOfBirth-DD');
            const dateOfBirthYearFieldInput = iframe.getByTestId('dateOfBirth-YYYY');
            const addressFieldInput = iframe.getByTestId('address');
            const cityFieldInput = iframe.getByTestId('city');
            const postalCodeFieldInput = iframe.getByTestId('zipCode');
            const currencyCodeFieldInput = iframe.getByTestId('currencyCode');
            const phoneNumberFieldInput = iframe.getByTestId('phone');
            const termsCheckbox = iframe.getByTestId('acceptTermsAndConditions');
            const acceptAttestationCheckbox = iframe.getByTestId('acceptAttestation');
            const createAccountButton = iframe.getByTestId('registration-submit-button');

            await emailFieldInput.fill('########@#####.io');
            await passwordFieldInput.fill('########!');
            await userNameFieldInput.fill('#########');
            await firstNameFieldInput.fill('Test');
            await lastNameFieldInput.fill('User');
            await dateOfBirthMonthFieldInput.fill('01');
            await dateOfBirthDayFieldInput.fill('01');
            await dateOfBirthYearFieldInput.fill('1990');
            await addressFieldInput.fill('123 Test Street');
            await cityFieldInput.fill('Test City');
            await postalCodeFieldInput.fill('1234');
            await phoneNumberFieldInput.fill('5507355555');
            await termsCheckbox.check();
            await acceptAttestationCheckbox.check();
            await expect(currencyCodeFieldInput).toBeVisible();
            

            const currencyDisplay = iframe.getByTestId('currencyCode').locator('button');

            await expect(currencyDisplay).toContainText('TRY');

            await createAccountButton.click();

            await expect(createAccountButton).toBeEnabled({ timeout: 10000 });
            
            const welcomeTitle = iframe.locator('h1.text-organisms-panel-title-default');

            await expect(welcomeTitle).toBeVisible();
        });

        test('Close registration modal', async ({page})=> {
            await page.goto('https://kazancasino-stage.fsclub.tech/');

            const registerButton = page.locator('.register-button-holder #buttonHeaderRegister');
            const iframe = page.frameLocator('#newRegistrationIframe');
            const closeButton = iframe.getByTestId('registration-close-button');

            await registerButton.click();
            await closeButton.click();
            
            await expect(closeButton).not.toBeVisible();
        });
});