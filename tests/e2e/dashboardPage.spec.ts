import { LoginPage } from "pages/LoginPage";
import { test } from "utils/fixtures";
import { config } from "utils/constants";
import { DashboardPage } from "pages/DashboardPage";
import { expect } from "@playwright/test";

/**
 * @description OrangeHRM Dashboard Page Tests
 */

test.describe('OrangeHRM dashboard Page Tests scripts', () => {

    let pages : { loginPage : LoginPage, dashboardPage : DashboardPage}
    /**
     * @description : Verify user able to Login successfully
     *  
     */
    test.beforeEach('Navigate to browser and launch url before each test script',async ({page,testBase }) => {
       
      pages = await testBase.initializeTest(LoginPage,DashboardPage);
      await testBase.launchUrl(config.baseUrl);
      page= testBase.getPage();
      expect(await page.title()).toContain(config.pageTitle);
      await pages.loginPage.loginToApplication(config.username,config.password);
      await pages.dashboardPage.selectItemFromMainMenu(config.dashboardPageTitle);
    });
    /**
     * @description Verify the user is able to view "My Actions" and "Quick launch" sub module in dashboard page
     * @testcaseID E2E_DB_TC_01
     */

    test('Verify the user is able to view "My Actions" and "Quick launch" sub module in dashboard page',{tag:'@e2e'},async({})=>{
      console.log(test.info().title);
      expect(await pages.dashboardPage.getMyActionsLocator().isVisible()).toBeTruthy();
      expect(await pages.dashboardPage.getDashboardWidgetTitle().getByText('Quick Launch').isVisible()).toBeTruthy();
    });

});