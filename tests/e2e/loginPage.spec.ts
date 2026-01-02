
import {test} from "../../utils/fixtures"
import { expect } from "@playwright/test";
import { LoginPage } from "pages/LoginPage";
import { config } from "utils/constants";
import loginDetails from "testData/JsonFiles/login_details.json";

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
     * @description Verify user should be able to click login button
     * @testcaseID OS_TC_1
     */
    test('Verify user should be able to click login button "@e2e"', async () => {
        await pages.loginPage.enterLoginDetails(loginDetails);
        expect(await pages.loginPage.verifyLandingPage());
    });
});
