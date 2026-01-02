import { test } from "utils/fixtures";
import { expect } from "@playwright/test";
import { LoginPage } from "pages/LoginPage";
import PersonalDetailsPage from "pages/myinfo/PersonalDetailsPage"
import RecruitmentPage from "pages/recruitment/RecruitmentPage";
import AddCandidatePage from "pages/recruitment/AddCandidatePage";
import { AdminPage } from "pages/AdminPage";
import { config } from "utils/constants";
import { verifyEqual } from "utils/errorHandling/genericActions";
import personalDetails from "testData/JsonFiles/personal_details.json"

/**
 * @description OrangeHRM Myinfo Page Tests
 */

test.describe('OrangeHRM Recruitment Page Tests', () => {
    
        let pages: {
            loginPage: LoginPage;
            personalDetailsPage: PersonalDetailsPage;
            recruitmentPage : RecruitmentPage;
            addCandidatePage : AddCandidatePage;
            adminPage : AdminPage;
        };
    
        /**
         * @description Initialize pages and navigate to the base URL before each test script
         */
        test.beforeEach('Navigate to browser and launch URL', async ({ page, testBase }) => {
            pages = await testBase.initializeTest(LoginPage,PersonalDetailsPage,RecruitmentPage,AddCandidatePage,AdminPage);
            await testBase.launchUrl(config.baseUrl);
            page = testBase.getPage();
            expect(await page.title()).toContain(config.pageTitle);
            await pages.loginPage.loginToApplication(config.username,config.password);
            await pages.personalDetailsPage.selectItemFromMainMenu(config.myinfoPageTitle);
        });

        /**
         * @description Verify the user is able to fill the Employee FullName
         * @testcaseID MI_TC_1
         */

        test('Verify the user is able to fill the Employee fullName',async () => {
            await pages.addCandidatePage.enterFullName(personalDetails.firstName,personalDetails.middleName,personalDetails.lastName);
            verifyEqual(personalDetails.firstName,await pages.personalDetailsPage.getFirstNameInputValue());
            verifyEqual(personalDetails.middleName,await pages.personalDetailsPage.getMiddleNameInputValue());
            verifyEqual(personalDetails.lastName,await pages.personalDetailsPage.getLastNameInputValue());
        })

        /**
         * @description Verify the user is able to fill the Employee Id and Other Id
         * @testcaseID MI_TC_3
         */

        test('Verify the user is able to fill the Employee Id and Other Id',async () => {
            await pages.personalDetailsPage.fillEmployeedIdAndOtherId(personalDetails);
        });

        /**
         * @descrption Verify the user is able to fill the Driver's License Number
         * @testcaseID MI_TC_4
         */

        test("Verify the user is able to fill the Driver's License Number",async () => {
            await pages.personalDetailsPage.fillDriverLicenseNumber(personalDetails)               
         });

         /**
          * @description Verify the user is able to select the License Expiry Date
          * @testcaseID MI_TC_5
          */

         test('Verify the user is able to select the License Expiry Date',async () => {
            await pages.personalDetailsPage.fillLicenseExpiryDate(personalDetails);
         });

         /**
          * @description Verify the user is able to select the Nationality
          * @testcaseID MI_TC_9
          */

         test('Verify the user is able to select the Nationality',async () =>{
            await pages.personalDetailsPage.clickOnLocator(pages.adminPage.getCountryDropdownButton().first());
            await pages.adminPage.selectFromDropdown(PersonalDetailsPage.Nationality);
         });

         /**
          * @description Verify the user is able to select the Marital Status
          * @testcaseID MI_TC_10
          */

         test('Verify the user is able to select the Marital Status',async () => {
            await pages.personalDetailsPage.clickOnLocator(pages.adminPage.getCountryDropdownButton().nth(1));
            await pages.adminPage.selectFromDropdown(PersonalDetailsPage.MaritalStatus[1]);
         });

         /**
          * @description Verify the user is able to select the Date of Birth
          * @testcaseID MI_TC_11
          */

         test('Verify the user is able to select the Date of Birth',async () => {
            await pages.personalDetailsPage.fillDateOfBirth(personalDetails);
         });

         /**
          * @description Verify the user is able to select the Gender Radio options
          * @testcaseID MT_TC_12
          */
         test.only('Verify the user is able to select the Gender Radio options',async () => {
            await pages.personalDetailsPage.getParentGenderLocator().getByText(personalDetails.gender[0]).first().click();
         });


});