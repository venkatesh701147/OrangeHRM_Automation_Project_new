import { test } from "utils/fixtures";
import { expect } from "@playwright/test";
import { LoginPage } from "pages/LoginPage";
import { DashboardPage } from "pages/DashboardPage";
import RecruitmentPage from "pages/recruitment/RecruitmentPage";
import AddCandidatePage from "pages/recruitment/AddCandidatePage";
import VacanciesPage from "pages/recruitment/VacanciesPage";
import PersonalDetailsPage from "pages/myinfo/PersonalDetailsPage";
import { config } from "utils/constants";
import { verifyEqual } from "utils/errorHandling/genericActions";

/**
 * @description OrangeHRM Recruitment Page Tests
 */

test.describe('OrangeHRM Recruitment Page Tests', () => {

    let pages: {
        loginPage: LoginPage;
        dashboardPage: DashboardPage;
        recruitmentPage: RecruitmentPage;
        addCandidatePage: AddCandidatePage;
        vacanciesPage : VacanciesPage;
        personalDetailsPage : PersonalDetailsPage
    };

    /**
     * @description Initialize pages and navigate to the base URL before each test script
     */
    test.beforeEach('Navigate to browser and launch URL', async ({ page, testBase }) => {
        pages = await testBase.initializeTest(LoginPage, DashboardPage, RecruitmentPage, AddCandidatePage, VacanciesPage,PersonalDetailsPage);
        await testBase.launchUrl(config.baseUrl);
        page = testBase.getPage();
        expect(await page.title()).toContain(config.pageTitle);
        await pages.loginPage.loginToApplication(config.username,config.password);
    });

    /**
     * @description Verify the user should able to see all the components in the Vacancies page
     * @testcaseID R_TC_11
     */
    test('Verify the user should able to see all the components in the Vacancies page', async () => {
        //await pages.recruitmentPage.navigateToRecruitment();
        await pages.personalDetailsPage.selectItemFromMainMenu(config.recruitmentPageTitle);
        await pages.vacanciesPage.navigateToVacancies();
        await pages.vacanciesPage.verifyVacancyPageComponents();
        await pages.recruitmentPage.verifyCommonPageElements();
    });

    /**
     * @description Verify the user should able to add a new vacancy
     * @testcaseID R_TC_12
     */

    test.skip('Verify the user should able to add a new vacancy', async () => {
        await pages.recruitmentPage.navigateToRecruitment();
        await pages.vacanciesPage.navigateToVacancies();
        await pages.recruitmentPage.clickOnAddButton();
        verifyEqual(RecruitmentPage.subModule.addVacancy, await pages.recruitmentPage.getMainTitle());
    });

    /**
     * @description Verify all the components in the add new Vacancies page
     * @testcaseID R_TC_13
     */
    test('Verify all the components in the add new Vacancies page', async () => {
        await pages.recruitmentPage.navigateToRecruitment();
        await pages.vacanciesPage.navigateToVacancies();
        await pages.recruitmentPage.clickOnAddButton();
        await pages.vacanciesPage.verifyVacancyPageComponents();
        await pages.recruitmentPage.verifyCommonPageElementsforAdd();  
   });
});