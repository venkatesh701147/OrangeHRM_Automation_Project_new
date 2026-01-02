import { test } from "utils/fixtures";
import { expect } from "@playwright/test";
import { LoginPage } from "pages/LoginPage";
import { DashboardPage } from "pages/DashboardPage";
import RecruitmentPage from "pages/recruitment/RecruitmentPage";
import AddCandidatePage from "pages/recruitment/AddCandidatePage";
import { config } from "utils/constants";
import LeavePage from "pages/LeavePage";
import loginDetails from "../../testData/JsonFiles/login_details.json"
import leaveDetails from "../../testData/JsonFiles/leave_details.json";

/**
 * @description OrangeHRM Leave Page Tests
 */

test.describe('OrangeHRM Leave Page Tests', () => {

    let pages: {
        loginPage: LoginPage;
        dashboardPage: DashboardPage;
        recruitmentPage: RecruitmentPage;
        addCandidatePage: AddCandidatePage;
        leavePage: LeavePage;
    };

    /**
     * @description Initialize pages and navigate to the base URL before each test script
     */
    test.beforeEach('Navigate to browser and launch URL', async ({ page, testBase }) => {
        pages = await testBase.initializeTest(LoginPage, DashboardPage, RecruitmentPage, AddCandidatePage, LeavePage);
        await testBase.launchUrl(config.baseUrl);
        page = testBase.getPage();
        expect(await page.title()).toContain(config.pageTitle);
        await pages.loginPage.enterLoginDetails(loginDetails);
    });

    /**
     * @description Apply Leave and Verify Leave Balance
     */
    test('Apply leave and verify leave balance', async () => {
        await pages.leavePage.navigateToLeaveModule();
        await pages.leavePage.applyForLeave(leaveDetails); 
        await pages.leavePage.verifyLeaveBalance(leaveDetails);  
    });

});