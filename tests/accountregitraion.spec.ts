/*
testcase: account registration
step1: open the browser and navigate to the application
step2: click on my account link 
step3: click on register link
step4: enter first name, last name, email, telephone, password and confirm password
step5: select privacy policy checkbox
step6: click on continue button
expected result: user should be registered successfully and confirmation message should be displayed
*/
import { test, expect } from '@playwright/test';

import { HomePage } from '../pages/HomePage';

import { RegistrationPage } from '../pages/RegistrationPage';

import {RandomDataUtil} from '../utils/randomDataGenerator';

import {TestConfig} from '../test.config';

test('Account Registration Test', async ({ page }) => {
const config = new TestConfig();
await page.goto(config.appUrl); //navigate to home page
const homePage = new HomePage(page);
await homePage.clickMyAccount(); //click on my account link
await homePage.clickRegister(); //click on register link
const registrationPage = new RegistrationPage(page);
//generate random data for registration
await registrationPage.setFirstName(RandomDataUtil.getFirstName());
await registrationPage.setLastName(RandomDataUtil.getlastName());
await registrationPage.setEmail(RandomDataUtil.getEmail());
await registrationPage.setTelephone(RandomDataUtil.getPhoneNumber());
const password = RandomDataUtil.getPassword();
await registrationPage.setPassword(password);
await registrationPage.setConfirmPassword(password);
await registrationPage.setPrivacyPolicy();
await registrationPage.clickContinue();
//verify confirmation message
const confirmationMsg = await registrationPage.getConfirmationMsg();
expect(confirmationMsg).toContain('Your Account Has Been Created!');
});