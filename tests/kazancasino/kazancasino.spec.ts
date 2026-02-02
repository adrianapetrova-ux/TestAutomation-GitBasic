import { test, expect } from '@playwright/test';

test('Kazan Casino homepage title', async ({ page }) => {
  await page.goto('https://kazancasino-stage.fsclub.tech/');
  await expect(page).toHaveTitle('Kazancasino | Play Smarter | Lobby');
});

test('login in kazancasino', async ({page})=> {

  await page.goto('https://kazancasino-stage.fsclub.tech/');

  const loginButton = page.locator('.user-login-button #buttonHeaderLogin');
  const iframe = page.frameLocator('#newLoginIframe');
  const userNameFieldInput = iframe.getByTestId('userName');
  const passwordFieldInput = iframe.getByTestId('password');
  const submitButton = iframe.getByTestId('login-submit-button');


  await loginButton.click();
  await userNameFieldInput.fill('AdiKazanCAP3');
  await passwordFieldInput.fill('Password01');
  await submitButton.click();

  const loggedUserName = page.getByTestId('loggedUserName');

  await expect(loggedUserName).toBeVisible();
  await expect(loggedUserName).toHaveText('AdiKazanCAP3');
});


test('unsuccessful login - account locked after 3 failed attempts', async ({ page }) => {
  await page.goto('https://kazancasino-stage.fsclub.tech/');

  const loginButton = page.locator('.user-login-button #buttonHeaderLogin');
  const iframe = page.frameLocator('#newLoginIframe');

  const userNameField = iframe.getByTestId('userName');
  const passwordField = iframe.getByTestId('password');
  const submitButton = iframe.getByTestId('login-submit-button');
  
  await loginButton.click();

  const maxAttempts = 3;
  for (let i = 1; i <= maxAttempts; i++) {
    await userNameField.fill('AdiKazanCAP3');
    await passwordField.fill(`WrongPass${i}!`);
    await submitButton.click();
  };

  await expect(
  page.frameLocator('#newLoginIframe').locator('div.text-on-surface-error span').filter({ hasText: 'Hesabınız askıya alınmıştır' })).toBeVisible();

  const loggedUserName = page.getByTestId('loggedUserName');
  await expect(loggedUserName).not.toBeVisible();
});

test('unsuccessful login - empty fields', async ({ page }) => {

  await page.goto('https://kazancasino-stage.fsclub.tech/');

  const loginButton = page.locator('.user-login-button #buttonHeaderLogin');
  const iframe = page.frameLocator('#newLoginIframe');

  const userNameFieldInput = iframe.getByTestId('userName');
  const passwordFieldInput = iframe.getByTestId('password');
  const submitButton = iframe.getByTestId('login-submit-button');

  await loginButton.click();

  await userNameFieldInput.fill('');
  await passwordFieldInput.fill('');

  await submitButton.click({timeout: 5000});

  await expect(page.frameLocator('#newLoginIframe').getByTestId('input-userName-error', {"UserName error message"})).toBeVisible();
  await expect(page.frameLocator('#newLoginIframe').getByTestId('input-password-error')).toBeVisible();

  const loggedUserName = page.getByTestId('loggedUserName');
  await expect(loggedUserName).toHaveCount(0);
});

test('Kazan Casino succesfull registration', async ({ page }) => {

  await page.goto('https://kazancasino-stage.fsclub.tech/');
  const registerButton = page.locator('.register-button-holder #buttonHeaderRegister');
  await registerButton.click();
 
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
  const userCountryCodeFieldInput = iframe.getByTestId('userCountryCode');
  const currencyCodeFieldInput = iframe.getByTestId('currencyCode');
  const phoneNumberFieldInput = iframe.getByTestId('phone');
  const termsCheckbox = iframe.getByTestId('acceptTermsAndConditions');
  const acceptAttestationCheckbox = iframe.getByTestId('acceptAttestation');
  const createAccountButton = iframe.getByTestId('registration-submit-button');

  await emailFieldInput.fill('adriana.petrova576@ventureslab.io');
  await passwordFieldInput.fill('Password01!');
  await userNameFieldInput.fill('TestUserAdi1');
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
  await iframe.getByTestId('userCountryCode').click();
  await iframe.getByTestId('userCountryCode').locator('select').selectOption('Turkey');
  const currencyDisplay = iframe.getByTestId('currencyCode').locator('button');
  await expect(currencyDisplay).toContainText('TRY');

  await createAccountButton.click();
  await expect(createAccountButton).toBeEnabled({ timeout: 10000 });
 
  const welcomeTitle = iframe.locator('h1.text-organisms-panel-title-default');

  await expect(welcomeTitle).toBeVisible();
});

test ('Kazan Casino - insuccessful registration - missing username', async ({page}) => {

  await page.goto('https://kazancasino-stage.fsclub.tech/');
  const registerButton = page.locator('.register-button-holder #buttonHeaderRegister');
  await registerButton.click();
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

  await emailFieldInput.fill('adriana.petrova576@ventureslab.io');
  await passwordFieldInput.fill('Password01!');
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

test ('Kazan Casino - insuccessful registration - missing password', async ({page}) => {

  await page.goto('https://kazancasino-stage.fsclub.tech/');
  const registerButton = page.locator('.register-button-holder #buttonHeaderRegister');
  await registerButton.click();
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

  await emailFieldInput.fill('adriana.petrova576@ventureslab.io');
  await passwordFieldInput.click();
  await userNameFieldInput.fill('Adriana12');
  await firstNameFieldInput.fill('Test');
  await lastNameFieldInput.fill('User');
  await dateOfBirthMonthFieldInput.fill('01');
  await dateOfBirthDayFieldInput.fill('01');
  await dateOfBirthYearFieldInput.fill('1990');

  const usernameError = iframe.getByTestId('input-password-error');
  await expect(usernameError).toBeVisible();
  await expect(createAccountButton).toBeDisabled();
});

