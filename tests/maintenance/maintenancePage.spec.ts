import { expect } from "@playwright/test";
import { AdminPage } from "pages/AdminPage";
import { DashboardPage } from "pages/DashboardPage";
import { LoginPage } from "pages/LoginPage";
import { MaintenancePage } from "pages/MaintenancePage";
import { config } from "utils/constants";
import { clickElement, fillInput } from "utils/errorHandling/genericActions";
import { test } from "utils/fixtures";

/**
 * @description OrangeHRM Maintenance Page Tests
 */

test.describe('OrangeHRM Maintenance Page Tests scripts', () => {

  let pages : { loginPage : LoginPage, adminPage:AdminPage, dashboardPage : DashboardPage,maintenancePage:MaintenancePage}
        
    /**
     * @description : Verify that user able navigate to Maintenance Page 
     *  
     */
    test.beforeEach('Navigate to browser and launch url before each test script',async({testBase})=>{
      pages = await testBase.initializeTest(LoginPage,DashboardPage,AdminPage,MaintenancePage);
      await testBase.launchUrl(config.baseUrl);
      const page =testBase.getPage();
      await expect( page.url()).toContain(config.baseUrl);
      await pages.loginPage.loginToApplication(config.username,config.password);
      await pages.maintenancePage.selectItemFromMainMenu(config.maintenancePageTitle);
    });
    /**
     * @description: Verify that user able click on Maintenance feature or Not
     * @testcaseID MAIN_TC_01
     */
    test('Verify that user able click on Maintenance feature or Not',async({})=>{
      console.log(test.info().title);
      expect(await pages.maintenancePage.getAdminAccessTitleLocator().innerText()).toContain(MaintenancePage.administratorTitle);
      expect(await pages.maintenancePage.getAdminAccessTitleLocator().isVisible()).toBeTruthy();
    });
    /**
     * @description: Verify that user able Navigate to Administor Access Page & get it's Title
     *  @testcaseID MAIN_TC_02
     */
    test('Verify that user able Navigate to Administor Access Page & get its Title',async({})=>{
      console.log(test.info().title);
      expect(await pages.maintenancePage.getAdminAccessTitleLocator().innerText()).toContain(MaintenancePage.administratorTitle);
    });

    /**
     * @description: Verify that user able get access Administrator and validate that user is on Maintenance Page
     * @testcaseID MAIN_TC_03
     */
    test('Verify that user able get access Administrator and validate that user is on Maintenance Page',{tag: '@regression'},async({})=>{
      console.log(test.info().title);
      await fillInput (pages.maintenancePage.passwordLocator(), config.password);
      await clickElement(pages.maintenancePage.confirmLocator());
      await pages.maintenancePage.verifyPageHeaderTitle(config.maintenancePageTitle);
    });

    /**
     * @description: Verify that user able to navigate to User Management Page and get it's Title
     * @testcaseID MAIN_TC_04
     */
    test('Verify user should be able to access with invalid data in "Password" field.',async({})=>{
      console.log(test.info().title);
      await fillInput (pages.maintenancePage.passwordLocator(), config.invalidPassword);
      await clickElement(pages.maintenancePage.confirmLocator()); 
      expect(await pages.maintenancePage.getErrorMessageLocator().innerText()).toContain(MaintenancePage.errorMessage);
    });

    /**
     * @description: Verify the user should able to see all the components in the Purge Employee Records Page
     * @testcaseID MAIN_TC_05
     */
    test('Verify the user should able to see all the components in the Purge Employee Records Page',{tag:'@complexScenario'},async({})=>{
      console.log(test.info().title);
      await pages.maintenancePage.veriftyUserShouldNavigateToMaintenancePage();
      await pages.maintenancePage.verifyPurgeRecordCompoments(MaintenancePage.textComponents);
    });

    /**
     * @description: Verify the user is able to search existing Past Employee.
     *@testcaseID MAIN_TC_06 
     */
    test('Verify the user is able to search existing Past Employee.',{tag:'@negative'},async({})=>{
      console.log(test.info().title);
      await pages.maintenancePage.veriftyUserShouldNavigateToMaintenancePage();
      await fillInput (pages.maintenancePage.pastEmployeeLocator(), MaintenancePage.enterPastEmployeeName);
      await clickElement(pages.maintenancePage.searchButtonLocator());
      expect(await pages.maintenancePage.getPastEmployeeParentLocator().getByText('Invalid').innerText()).toContain(MaintenancePage.errorMessage.split(' ')[0]);
    });

    /**
     * @description: Verify the user is able to see the searched term is filtered in the table.
     *@testcaseID MAIN_TC_07 
     */
    test.only('Verify the user is able to see the searched term is filtered in the table.',async({})=>{
      console.log(test.info().title);
      await pages.maintenancePage.veriftyUserShouldNavigateToMaintenancePage();
      await pages.adminPage.clickOnLocator(pages.adminPage.getTopBarNavMenu());
      await pages.adminPage.selectTopBarNavDropdownMenuItem(pages.maintenancePage.getTopBarNavMenuItems(),'Candidate Records');
      await pages.maintenancePage.selectGenericTextFromDropdown (pages.maintenancePage.pastEmployeeLocator(), 'r');
      await clickElement(pages.maintenancePage.searchButtonLocator());
    });
});