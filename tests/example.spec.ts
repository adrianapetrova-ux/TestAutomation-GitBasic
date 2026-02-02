import { test, expect } from '@playwright/test';

test ('homepage title', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');

  await expect(page).toHaveTitle('The Internet');
});    

test('redirect link', async ({page})=> {
  await page.goto('https://the-internet.herokuapp.com');
  await page.getByRole('link', { name: 'Redirect Link' }).click();

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/redirector');
});

test('redirection page', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/redirector');
  await page.getByRole('link', { name: 'here' }).click();

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/status_codes');
});

test('status code 200', async ({page})=> {
  await page.goto('https://the-internet.herokuapp.com/status_codes');
  await page.getByRole('link', { name: '200' }).click();

  await expect(page.getByText('This page returned a 200 status code.')).toBeVisible();
  await expect (page).toHaveURL('https://the-internet.herokuapp.com/status_codes/200');
});

test('status code 301', async ({page})=> {
  await page.goto('https://the-internet.herokuapp.com/status_codes');
  await page.getByRole('link', { name: '301' }).click();

  await expect(page.getByText('This page returned a 301 status code.')).toBeVisible();
  await expect (page).toHaveURL('https://the-internet.herokuapp.com/status_codes/301');
});

test('status code 404', async ({page})=> {
  await page.goto('https://the-internet.herokuapp.com/status_codes');
  await page.getByRole('link', { name: '404' }).click();

  await expect(page.getByText('This page returned a 404 status code.')).toBeVisible();
  await expect (page).toHaveURL('https://the-internet.herokuapp.com/status_codes/404');
});

test('status code 500', async ({page})=> {
  await page.goto('https://the-internet.herokuapp.com/status_codes');
  await page.getByRole('link', { name: '500' }).click();

  await expect(page.getByText('This page returned a 500 status code.')).toBeVisible();
  await expect (page).toHaveURL('https://the-internet.herokuapp.com/status_codes/500');
});

test('status codes', async ({page})=> {
  const statusCodes = ['200', '301', '404', '500'];
  for (const code of statusCodes) {
  await page.goto(`https://the-internet.herokuapp.com/status_codes/${code}`);
  }
  await page.getByRole('link', { name: 'here' }).click();

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/status_codes');
});

test('inputs', async ({page})=> {
  await page.goto('https://the-internet.herokuapp.com');
  await page.getByRole('link', { name: 'Inputs' }).click();

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/inputs');
});

test('number input', async ({page})=> {
  await page.goto('https://the-internet.herokuapp.com/inputs');
  const inputField = page.getByRole('spinbutton');

  await inputField.fill('42');

  await expect(inputField).toHaveValue('42');

  await inputField.fill('-7');

  await expect(inputField).toHaveValue('-7');
});

test('add remove elements', async ({page})=> {
  await page.goto('https://the-internet.herokuapp.com');
  await page.getByRole('link', { name: 'Add/Remove Elements' }).click();

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/add_remove_elements/');
});


test('add and remove elements', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

  const addButton = page.getByRole('button', { name: 'Add Element' });
  const deleteButtons = page.getByRole('button', { name: 'Delete' });

  await addButton.click();
  await expect(deleteButtons).toHaveCount(1);

  await addButton.click();
  await expect(deleteButtons).toHaveCount(2);

  await addButton.click();
  await expect(deleteButtons).toHaveCount(3);

  await deleteButtons.nth(0).click();
  await expect(deleteButtons).toHaveCount(2);

  await deleteButtons.nth(0).click();
  await expect(deleteButtons).toHaveCount(1);

  await deleteButtons.nth(0).click();
  await expect(deleteButtons).toHaveCount(0);
});

test('checkboxes', async ({page})=> {
  await page.goto('https://the-internet.herokuapp.com');
  await page.getByRole('link', { name: 'Checkboxes' }).click();

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/checkboxes');
});

test('check and uncheck boxes', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  const checkboxes = page.getByRole('checkbox');

  await expect(checkboxes.nth(0)).not.toBeChecked();
  await expect(checkboxes.nth(1)).toBeChecked();

  await checkboxes.nth(0).check();
  await expect(checkboxes.nth(0)).toBeChecked();

  await checkboxes.nth(1).uncheck();
  await expect(checkboxes.nth(1)).not.toBeChecked();
});

test ('login in kazancasino', async ({page})=>{
  await page.goto('https://kazancasino-stage.fsclub.tech/');
  const loginButton = page.locator('.user-login-button #buttonHeaderLogin');
  
  const iframe = page.locator('#newLoginIframe');

  await expect(iframe).toBeVisible({timeout: 15000});
  const usernameFieldInput = iframe.getByTestId('userName');
  const passwordFieldInput = iframe.getByTestId('password');
  await loginButton.click();
  await usernameFieldInput.fill('AdiKazanCasino2');
  await passwordFieldInput.fill('Password01!');

  const submitButton = iframe.getByTestId('login-submit-button');
  await submitButton.click();

  await expect(page.getByTestId('loggerUserAvatar')).toBeVisible({timeout: 15000});
});

test('login in kazancasino2', async ({page})=> {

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

