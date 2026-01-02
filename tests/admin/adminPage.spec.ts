import { expect } from "@playwright/test";
import { AdminPage } from "pages/AdminPage";
import { LoginPage } from "pages/LoginPage";
import PersonalDetailsPage from "pages/myinfo/PersonalDetailsPage"
import { config} from "utils/constants";
import { verifyElementVisible, } from "utils/errorHandling/genericActions";
import { test } from "utils/fixtures";

/**
 * @description OrangeHRM Admin's Page Tests
 */
test.describe('OrangeHRM Admin Page Tests scripts', () => {

  let pages : { loginPage : LoginPage, adminPage : AdminPage,personalDetailsPage : PersonalDetailsPage}
        
    /**
     * @description : Verify that user able navigate to Admin Page 
     *  
     */
    test.beforeEach('Navigate to browser and launch url before each test script',async({testBase})=>{
      pages = await testBase.initializeTest(LoginPage,AdminPage,PersonalDetailsPage);
      await testBase.launchUrl(config.baseUrl);
      const page = testBase.getPage();
      expect(page.url()).toContain(config.baseUrl);
      await pages.loginPage.loginToApplication(config.username,config.password);
      await pages.adminPage.selectItemFromMainMenu(config.adminPageTitle);
    });

    /**
     * @description: Verify the user is able to see Admin page
     * @testcaseID: ADM_TC_01
     */
    test('Verify the user is able to see Admin page',{tag:'@sanity'} ,async({})=>{
      console.log(test.info().title);
      await pages.adminPage.verifyPageHeaderTitle(config.adminPageTitle);
    });

     /*
     * @description: Verify the user is able to see Top navigation dropdown features
     * @testcaseID: ADM_TC_02
     */
    test('Verify the user is able to see Top navigation dropdown features',{tag:'@smoke'} ,async({})=>{
      console.log(test.info().title);
      expect(await pages.adminPage.verifyPageHeaderTitle(config.adminPageTitle)).toContain(config.adminPageTitle);
    });
      
     /**
     * @description: Verify the user able to Navigate organisation dropdown button in Admin Module and create location
     * @testcaseID: ADM_TC_03
     */
    test('Verify the user able to Navigate organisation dropdown button in Admin Module and create location',{tag:'@complex Scenario'} ,async({})=>{
      console.log(test.info().title);
      await pages.adminPage.createLocationDetails();
      await verifyElementVisible(pages.adminPage.toastMessageLoactor(),'Location details not created');
    });

    /**
     * @description: Verify the user able to Navigate Configration dropdown button in Admin Module and navigate to Modules
     * @testcaseID: ADM_TC_04
     */
    test.only('Verify the user able to Navigate Configration dropdown button in Admin Module and navigate to Modules',{tag:'@complex Scenario'} ,async({})=>{
      console.log(test.info().title);
      await pages.adminPage.clickOnLocator(pages.adminPage.getTopBarNavMenu().last());
      await pages.adminPage.selectTopBarNavDropdownMenuItem(pages.adminPage.getConfigurationMenuItems(),'Modules');
      expect((await pages.adminPage.verifyElementIsChecked(await pages.adminPage.getMenuModulesEnable())).length).toEqual(11);
    });
});