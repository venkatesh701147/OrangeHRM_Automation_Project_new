import { expect } from "@playwright/test";
import { AdminPage } from "pages/AdminPage";
import { DirectoryPage } from "pages/DirectoryPage";
import { LoginPage } from "pages/LoginPage";
import { config } from "utils/constants";
import { test } from "utils/fixtures";

/**
 * @description OrangeHRM Directory Page Tests
 */
test.describe('OrangeHRM Directory Page Tests scripts', () => {

  let pages : { loginPage : LoginPage, adminPage:AdminPage,directoryPage : DirectoryPage}
        
    /**
     * @description : Verify that user able navigate to Admin Page 
     *  
     */
    test.beforeEach('Navigate to browser and launch url before each test script',async({testBase})=>{
      
      pages = await testBase.initializeTest(LoginPage, AdminPage, DirectoryPage);
      await testBase.launchUrl(config.baseUrl);
      const page = testBase.getPage();
      expect(page.url()).toContain(config.baseUrl);
      await pages.loginPage.loginToApplication(config.username,config.password);
      await pages.directoryPage.selectItemFromMainMenu(config.directoryPageTitle);
    });

    /**
     * @description: Verify the user is able to see directory page
     * @testcaseID: Dir_TC_01
     */
    test('Verify the user is able to see Directory page',{tag:'@sanity'} ,async({})=>{
      console.log(test.info().title);
      await pages.directoryPage.verifyPageHeaderTitle(config.directoryPageTitle);
    });

    

    /**
     * @description: Verify the user is able to see Top navigation dropdown Button fuctionality
     * @testcaseID: Dir_TC_02
     */
    test('Verify the user is able to see Top navigation dropdown Button fuctionality',{tag:'@smoke'} ,async({})=>{
      console.log(test.info().title);
      await pages.directoryPage.getDirectoryParentLocator().locator("div[class='--toggle']").getByRole('button').click();
      expect(await pages.directoryPage.getDirectoryParentLocator().locator('label').getByText('Employee Name').isVisible()).toBeFalsy();
      await pages.directoryPage.getDirectoryParentLocator().locator("div[class='--toggle']").getByRole('button').click();
      expect(await pages.directoryPage.getDirectoryParentLocator().locator('label').allTextContents()).toEqual(pages.directoryPage.searchFieldNames);
    });

    /**
     * @description: Verify the user is able to search and retrieve employee directory through search filters
     * @testcaseID: Dir_TC_03
     */
    test('Verify the user is able to search and retrieve employee directory through search filters',{tag:'@complex Scenario'} ,async({})=>{
      console.log(test.info().title);
      await pages.directoryPage.getDirectoryParentLocator().getByPlaceholder('Type for hints...').fill('R');
      await pages.directoryPage.selectGenericTextFromDropdown(pages.directoryPage.getDirectoryParentLocator(),'Ranga Akunuri');
      await pages.directoryPage.getDirectoryParentLocator().getByRole('button',{name:'Search'}).click();
      expect(await pages.directoryPage.getRecordFoundLocator().textContent()).toEqual('(1) Record Found');
      expect(await pages.directoryPage.getRecordLocator().textContent()).toContain(pages.directoryPage.searchFieldValues);
    });
});