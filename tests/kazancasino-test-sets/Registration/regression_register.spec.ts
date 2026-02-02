import { test, expect } from '@playwright/test';
import { describe } from 'node:test';

test.describe('Kazan Casino Registration Regression Tests', () => {

    test.beforeEach(async ({page}) => {
        await page.goto('https://kazancasino-stage.fsclub.tech/');
        const registerButton = page.locator('.register-button-holder #buttonHeaderRegister');
        await registerButton.click();
    });

        test('Kazan Casino Succesfull Registration', async ({ page }) => {
            await page.goto('https://kazancasino-stage.fsclub.tech/');

            const registerButton = page.locator('.register-button-holder #buttonHeaderRegister');
            const iframe = page.frameLocator('iframe#newRegistrationIframe');
            const emailFieldInput = iframe.getByTestId('email');
            const passwordFieldInput = iframe.getByTestId('password');
            const userNameFieldInput = iframe.getByTestId('userName');
            const firstNameFieldInput = iframe.getByTestId('firstName');
            const lastNameFieldInput = iframe.getByTestId('lastName');
            const dateOfBirthMonth = iframe.getByTestId('dateOfBirth-MM');
            const dateOfBirthDay = iframe.getByTestId('dateOfBirth-DD');
            const dateOfBirthYear = iframe.getByTestId('dateOfBirth-YYYY');
            const addressFieldInput = iframe.getByTestId('address');
            const cityFieldInput = iframe.getByTestId('city');
            const postalCodeFieldInput = iframe.getByTestId('zipCode');
            const phoneFieldInput = iframe.getByTestId('phone');
            const termsCheckbox = iframe.getByTestId('acceptTermsAndConditions');
            const attestationCheckbox = iframe.getByTestId('acceptAttestation');
            const createAccountButton = iframe.getByTestId('registration-submit-button');
        
            await registerButton.click();
            await emailFieldInput.fill('########@#######.io');
            await passwordFieldInput.fill('#######!');
            await userNameFieldInput.fill('#########');
            await firstNameFieldInput.fill('Adi');
            await lastNameFieldInput.fill('P');
            await dateOfBirthMonth.fill('01');
            await dateOfBirthDay.fill('01');
            await dateOfBirthYear.fill('1990');
            await addressFieldInput.fill('Some Address 123');
            await cityFieldInput.fill('Some City');
            await postalCodeFieldInput.fill('12345');
            await phoneFieldInput.fill('5123567825');
            await termsCheckbox.click();
            await attestationCheckbox.click();
            await expect(createAccountButton).toBeEnabled({ timeout: 50000 });
            await createAccountButton.click();
            
            const playButton = iframe.getByTestId('play-button');
            await expect(playButton, `The user is not registered successfully`).toBeVisible({ timeout: 1500900 });
        });

        test ('Kazan Casino - Unsuccessful Registration - Missing Username', async ({page}) => {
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
            const createAccountButton = iframe.getByTestId('registration-submit-button');

            await emailFieldInput.fill('########@#######.io');
            await passwordFieldInput.fill('#######!');
            await userNameFieldInput.click();
            await firstNameFieldInput.fill('Test');
            await lastNameFieldInput.fill('User');
            await dateOfBirthMonthFieldInput.fill('01');
            await dateOfBirthDayFieldInput.fill('01');
            await dateOfBirthYearFieldInput.fill('1990');

            const usernameError = iframe.getByTestId('input-userName-error');

            await expect(usernameError).toBeVisible();
            await expect(createAccountButton).toBeDisabled();
        });

        test ('Kazan Casino - Unsuccessful Registration - Missing Password', async ({page}) => {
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
            const createAccountButton = iframe.getByTestId('registration-submit-button');

            await emailFieldInput.fill('########@########.io');
            await passwordFieldInput.click();
            await userNameFieldInput.fill('######');
            await firstNameFieldInput.fill('Test');
            await lastNameFieldInput.fill('User');
            await dateOfBirthMonthFieldInput.fill('01');
            await dateOfBirthDayFieldInput.fill('01');
            await dateOfBirthYearFieldInput.fill('1990');

            const usernameError = iframe.getByTestId('input-password-error');

            await expect(usernameError).toBeVisible();
            await expect(createAccountButton).toBeDisabled();
        });

        test('Kazan Casino - Unsuccessful Registration - Invalid Email', async ({page}) => {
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
            const createAccountButton = iframe.getByTestId('registration-submit-button');

            await emailFieldInput.fill('smth');
            await passwordFieldInput.fill('#######!');
            await userNameFieldInput.fill('#########');
            await firstNameFieldInput.fill('Test');
            await lastNameFieldInput.fill('User');
            await dateOfBirthMonthFieldInput.fill('01');
            await dateOfBirthDayFieldInput.fill('01');
            await dateOfBirthYearFieldInput.fill('1990');

            const emailError = iframe.getByTestId('input-email-error');

            await expect(emailError).toBeVisible();
            await expect(createAccountButton).toBeDisabled();
        });

        test('Close registration modal', async ({page})=> {
            await page.goto('https://kazancasino-stage.fsclub.tech/');

            const registerButton = page.locator('.register-button-holder #buttonHeaderRegister');
            const iframe = page.frameLocator('#newRegistrationIframe');
            const closeButton = iframe.getByTestId('registration-close-button');

            await registerButton.click({timeout: 50000});
            await closeButton.click();
                
            await expect(closeButton).not.toBeVisible();
        });
});
