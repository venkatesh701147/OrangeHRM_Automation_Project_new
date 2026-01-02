import { test } from "utils/fixtures";
import { expect } from "@playwright/test";
import { LoginPage } from "pages/LoginPage";
import { config } from "utils/constants";
import loginDetails from "testData/JsonFiles/login_details.json";
import { invalidLoginDetails } from "utils/invalidLoginDetails";


/**
 * @description OrangeHRM Login Page Tests
 */


test.describe('OrangeHRM Login Page Tests', () => {
    let pages: { loginPage: LoginPage };

    /**
     * @description Initialize pages and navigate to the base URL before each test script
     */
    test.beforeEach('Navigate to browser and launch URL', async ({ page, testBase }) => {
        pages = await testBase.initializeTest(LoginPage);
        await testBase.launchUrl(config.baseUrl);
        page = testBase.getPage();
        expect(await page.title()).toContain(config.pageTitle);
    });

    /**
     * @description Verify user can navigate to the login page
     * @testcaseID OS_TC_0
     */


    test('Verify user can navigate to the login page ' ,{tag:'@sanity'}, async () => {
        console.log(test.info().title)
        await pages.loginPage.navigateToLogin();

        expect(await pages.loginPage.isLoginPageDisplayed()).toBeTruthy();

    })

    /**
     * @description Verify the OrangeHRM & Login logo exists and is visible
     * @testcaseID OS_TC_1
     */
    test('Should verify the OrangeHRM & Login logo exists and is visible',{tag:'@sanity'}, async () => {
        console.log(test.info().title)
        await pages.loginPage.verifyLogosInLoginPage();
    });

    /**
     * @description Verify the components available in Login page
     * @testcaseID OS_TC_2
     */
    test('Verify the components available in Login page',{tag:'@sanity'}, async () => {
        console.log(test.info().title)
        await pages.loginPage.enterUserDetails({ username: loginDetails.username });
    });

    /**
     * @description Verify the login button and forgot password option
     * @testcaseID OS_TC_3
     */
    test('Verify the login button and forgot password option ',{tag:'@sanity'}, async () => {
        console.log(test.info().title)
        await pages.loginPage.verifyLoginButtonAndForgotPasswordOption();
    });

    /**
     * @description Verify user should be able to enter data in Username field
     * @testcaseID OS_TC_4
     */
    test('Verify user should be able to enter data in "Username" field',{tag:'@sanity'}, async () => {
        console.log(test.info().title)
        await pages.loginPage.enterUserDetails({ username: loginDetails.username });
        await pages.loginPage.verifyUserNameText(loginDetails.username);
    });

    /**
     * @description Verify user should be able to enter data in Password field
     * @testcaseID OS_TC_5
     */
    test('Verify user should be able to enter data in "Password" field', async () => {
        await pages.loginPage.enterPasswordDetails({ password: loginDetails.password });
        await pages.loginPage.verifyPasswordText(loginDetails.password);
    });

    /**
     * @description Verify user should be able to click login button
     * @testcaseID OS_TC_6
     */
    test('Verify user should be able to click login button ',{tag:'@regression'}, async () => {
        console.log(test.info().title)
        await pages.loginPage.enterLoginDetails(loginDetails);
        expect(await pages.loginPage.verifyLandingPage());
    });

    /**
     * @description Verify user should be able to login and verify Dashboard
     * @testcaseID OS_TC_7
     */
    test('Verify user should be able to login and verify Dashboard', async () => {
        await pages.loginPage.enterLoginDetails(loginDetails);
        await pages.loginPage.verifyLandingPage();
    });

    /**
     * @description Verify user should be able to click forgot password button
     * @testcaseID OS_TC_8
     */
    test('Verify user should be able to click forgot password button', async () => {
        await pages.loginPage.clickOnForgotPasswordButton();
    });

    /**
     * @description Verify the components available in reset password page
     * @testcaseID OS_TC_9
     */
    test('Verify the components available in reset password page', async () => {
        await pages.loginPage.clickOnForgotPasswordButton();
        await pages.loginPage.verifyResetPasswordPage();
        await pages.loginPage.verifyResetUserName();
    });

    /**
     * @description Verify the cancel button in Reset Password Page
     * @testcaseID OS_TC_10
     */
    test('Verify the cancel button in Reset Password Page', async () => {
        await pages.loginPage.clickOnForgotPasswordButton();
        await pages.loginPage.verifyCancelButton();
    });

    /**
     * @description Verify cancel button functionality in reset page
     * @testcaseID OS_TC_11
     */
    test('Verify cancel button functionality in reset page', async () => {
        await pages.loginPage.clickOnForgotPasswordButton();
        await pages.loginPage.clickOnCancelButton();
        await pages.loginPage.verifyLogosInLoginPage();
    });

    /**
     * @description Verify reset password functionality in reset page
     * @testcaseID OS_TC_12
     */
    test('Verify reset password functionality in reset page',{tag:'@regression'}, async () => {
        console.log(test.info().title)
        await pages.loginPage.clickOnForgotPasswordButton();
        await pages.loginPage.clickOnResetButton();
    });
    /**
    * @description Verify user cannot login with incorrect credentials
    * @testcaseID OS_TC_13
    */
    test('Verify login fails with invalid Credentials',{tag:'@sanity'}, async () => {
        console.log(test.info().title)
    await pages.loginPage.enterLoginDetails(invalidLoginDetails);
    await pages.loginPage.verifyInvalidLoginMessage();
    });
    
});
