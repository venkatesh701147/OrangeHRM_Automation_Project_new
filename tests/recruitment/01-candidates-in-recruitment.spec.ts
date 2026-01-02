import { test } from "utils/fixtures";
import { expect } from "@playwright/test";
import { LoginPage } from "pages/LoginPage";
import { DashboardPage } from "pages/DashboardPage";
import RecruitmentPage from "pages/recruitment/RecruitmentPage";
import AddCandidatePage from "pages/recruitment/AddCandidatePage";
import { config } from "utils/constants";
import { verifyEqual } from "utils/errorHandling/genericActions";
import CandidateDetails from "../../testData/JsonFiles/addcandidate_details.json"

/**
 * @description OrangeHRM Recruitment Page Tests
 */

test.describe('OrangeHRM Recruitment Page Tests', () => {

    let pages: {
        loginPage: LoginPage;
        dashboardPage: DashboardPage;
        recruitmentPage: RecruitmentPage;
        addCandidatePage: AddCandidatePage;
    };

    /**
     * @description Initialize pages and navigate to the base URL before each test script
     */
    test.beforeEach('Navigate to browser and launch URL', async ({ page, testBase }) => {
        pages = await testBase.initializeTest(LoginPage, DashboardPage, RecruitmentPage, AddCandidatePage);
        await testBase.launchUrl(config.baseUrl);
        page = testBase.getPage();
        expect(await page.title()).toContain(config.pageTitle);
        await pages.loginPage.loginToApplication(config.username,config.password);
    });

    /**
     * @description Verify the user is able to see Recruitment page
     * @testcaseID R_TC_1
     */
    test('Verify the user is able to see Recruitment page "@sanity"', async () => {
        //await pages.maintenancePage.selectItemFromMainMenu(config.dashboardPageTitle);
        await pages.recruitmentPage.navigateToRecruitment();
        verifyEqual(config.recruitmentPageTitle, await pages.recruitmentPage.getActivePageTitle());
    });

    /**
     * @description Verify the user should be able to see all the components in the Candidates page
     * @testcaseID R_TC_2
     */
    test('Verify the user should be able to see all the components in the Candidates page "@sanity"', async () => {
        await pages.recruitmentPage.navigateToRecruitment();
        expect(await pages.recruitmentPage.getRecruitmentheaderTitleLocator().isVisible());
        await pages.recruitmentPage.verifyCandidatePageComponents();
        await pages.recruitmentPage.verifyCommonPageElements();
    });

    /**
     * @description Verify the user is able to add a new Candidate
     * @testcaseID R_TC_3
     */
    test('Verify the user is able to add a new Candidate "@sanity"', async () => {
        await pages.recruitmentPage.navigateToRecruitment();
        await pages.recruitmentPage.clickOnAddButton();
        verifyEqual(RecruitmentPage.subModule.addCandidate, await pages.recruitmentPage.getMainTitle());
    });

    /**
     * @description Verify all the components in the add new Candidates page
     * @testcaseID R_TC_4
     */
    test('Verify all the components in the add new Candidates page', async () => {
        await pages.recruitmentPage.navigateToRecruitment();
        await pages.recruitmentPage.clickOnAddButton();
        await pages.recruitmentPage.verifyAddNewCandidatePageComponents();
        await pages.recruitmentPage.verifyCommonPageElementsforAdd();
    });

    /**
     * @description Verify the user can able to create a candidate with all the positive and valid data
     * @testcaseID R_TC_5
     */
    test('Verify the user can able to create a candidate with all the positive and valid data ',{tag:'@complex'}, async () => {
        console.log(test.info().title)
        await pages.recruitmentPage.navigateToRecruitment();
        await pages.recruitmentPage.clickOnAddButton();
        await pages.addCandidatePage.enterCandidateDetailsAndSave(CandidateDetails);
        verifyEqual(RecruitmentPage.subModule.applicationStage,await pages.addCandidatePage.getPageHeader());
    });

    /**
     * @description Verify the user can able to see the created record in the list.
     * @testId - R_TC_6
     */

    test('Verify the user can able to see the created record in the list "@regression"',async ({}) => {
        await pages.recruitmentPage.navigateToRecruitment();
        await pages.recruitmentPage.clickOnAddButton();
        await pages.addCandidatePage.enterCandidateDetailsAndSave(CandidateDetails);
        verifyEqual(RecruitmentPage.subModule.applicationStage,await pages.addCandidatePage.getPageHeader());
    });
});
