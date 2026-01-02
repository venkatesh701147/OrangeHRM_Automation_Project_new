import { expect } from "@playwright/test";
import { LoginPage } from "pages/LoginPage";
import { PerformancePage } from "pages/PerformancePage";
import { config } from "utils/constants";
import { test } from "utils/fixtures";



/**
 * @description OrangeHRM Performance Page Tests
 */
test.describe('OrangeHRM Performance Page Tests scripts', () => {

    let pages : { loginPage : LoginPage, performancePage : PerformancePage}
    /**
     * @description : Verify user able to Login successfully
     *  
     */
    test.beforeEach('Navigate to browser and launch url before each test script',async ({page,testBase }) => {
       
      pages = await testBase.initializeTest(LoginPage,PerformancePage);
      await testBase.launchUrl(config.baseUrl);
      page= testBase.getPage();
      expect(await page.title()).toContain(config.pageTitle);
      await pages.loginPage.loginToApplication(config.username,config.password);
      await pages.performancePage.selectItemFromMainMenu(config.performanceTitle);
    });

    /**
     * @description: Verify that user able to check that employee past details
     */
    test('Verify that user able to check that employee past details',{tag:'@complex Scenario'},async({})=>{
        await pages.performancePage.selectFromDropdown(PerformancePage.myReview);
        expect(await pages.performancePage.getRecordFromMyReview().allTextContents()).toEqual(PerformancePage.recordTable);
    });
    
});