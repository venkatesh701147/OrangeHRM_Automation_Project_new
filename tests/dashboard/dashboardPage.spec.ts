import { LoginPage } from "pages/LoginPage";
import { test } from "utils/fixtures";
import { config } from "utils/constants";
import { DashboardPage } from "pages/DashboardPage";
import { expect } from "@playwright/test";
import { checkElementIsVisible, compareArray, verifyEqual } from "utils/errorHandling/genericActions";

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
      await  pages.dashboardPage.selectItemFromMainMenu(config.dashboardPageTitle);
    });
    /**
     * @description Verify the user is able to see dashboard page
     * @testcaseID DB_TC_01
     */ 
    test('Verify the user is able to see dashboard page ',{tag:'@sanity'}, async ({}) => {
      console.log(test.info().title); 
      let Actual = await pages.dashboardPage.getDashboardHeaderTitleLocator().textContent();
      console.log('Actual Result is User on dashboard Page-->  '+ Actual +' and Expected Result is user should be on --> '+config.dashboardPageTitle)
      expect(Actual).toContain(DashboardPage.dashboard);
    });

    /**
     * @description Verify the user is able to see "Time at Work" sub module in dashboard page
     * @testcaseID DB_TC_02
     */
    test('Verify the user is able to see Time at Work sub module in dashboard page', async ({}) => {
      console.log(test.info().title);
      let flag =await pages.dashboardPage.getTimeAtWorkLocator().isVisible();
      console.log('Time At Work is Visiable as Expected')
      expect(flag).toBeTruthy();  
    });

    /**
     * @description Verify the user is able to redirect from the timer in Time at Work sub module in dashboard page.
     * @testcaseID DB_TC_03
     */
    test('Verify the user is able to redirect from the timer in Time at Work sub module in dashboard page.', async ({}) => {
      console.log(test.info().title);
      console.log('Time At Work is Visiable as Expected');
      expect(await pages.dashboardPage.getTimeAtWorkLocator().isVisible()).toBeTruthy();
      expect(await pages.dashboardPage.getTimeAtWorkLocator().textContent()).toContain(DashboardPage.timeAtWork);
    });

    /**
     * @description Verify the user is able to see My Actions sub module in dashboard page
     * @testcaseID DB_TC_04
     */
    test('Verify the user is able to see My Actions sub module in dashboard page.', async ({}) => {
      console.log(test.info().title);
      console.log("Verified that user click on Dashboard successfully");
      let flag = await pages.dashboardPage.getMyActionsLocator().isVisible();
      expect(flag).toBeTruthy()
    });

    /**
     * @description: Verify the user is able to view "My Actions" sub module in dashboard page. 
     * @testcaseID DB_TC_05
     */
    test('Verify the user is able to view "My Actions" sub module in dashboard page.',{tag:'@regression'},async({})=>{
      console.log(test.info().title);
      console.log("Verified that user click on Dashboard successfully");
      expect(await pages.dashboardPage.getMyActionsLocator().isVisible()).toBeTruthy();     
    });

    /**
     * @description: Verify the user is able to view all the Widgets in dashboard page. 
     * @testcaseID DB_TC_06
     */
    test('Verify the user is able to view all the Widgets in dashboard page.',{tag:'@complex Scenario'},async({})=>{
      console.log(test.info().title);
      expect(await compareArray(await pages.dashboardPage.getWidgetTitles(),DashboardPage.widgetTitles)).toBeTruthy();
    });

    /**
     * @description: Verify the user is able to redirect from the timer in Attendance module in dashboard page.
     * @testcaseID DB_TC_07
     */
      test('Verify the user is able to redirect from the timer in Attendance module in dashboard page.',{tag:'@regression'}, async ({}) => {
        console.log(test.info().title);
        expect(await pages.dashboardPage.getTimeAtWorkLocator().isVisible()).toBeTruthy();
        await pages.dashboardPage.getLocatorsUntillItVisible(pages.dashboardPage.getAttendanceCardBarLocator().getByRole('button'));
        expect(await pages.dashboardPage.getPageHeaderParentLocator().getByText('Attendance',{exact:true}).first().innerText()).toContain(DashboardPage.attendanceHeader);
    });

    /**
     * @description: Verify the user is able to redirect Recruitment page from "My Actions" sub module in dashboard page.
     * @TestcaseID DB_TC_08
     * 
     */
    test('Verify the user is able to redirect Recruitment page from "My Actions" sub module in dashboard page.',{tag:'@regression'},async({})=>{
      console.log(test.info().title);
      await pages.dashboardPage.getLocatorsUntillItVisible(pages.dashboardPage.getMyActionsToDoParentLocator().getByText('(1) Candidate to Interview'));
      verifyEqual(config.recruitmentPageTitle,await pages.dashboardPage.getPageHeaderParentLocator().getByText('Recruitment',{exact:true}).first().innerText());

    });

    /**
     * @description: Verify the user is able to time sheet page from "Quick Launch" sub module in dashboard page.
     * @TestcaseID DB_TC_09
     */
    test('Verify the user is able to time sheet page from "Quick Launch" sub module in dashboard page.',{tag:'@regression'}, async ({}) => {
      console.log(test.info().title);
      await pages.dashboardPage.getLocatorsUntillItVisible(pages.dashboardPage.getQuickLaunchParentLocator().getByTitle('Timesheets').first());
      verifyEqual(config.timePageTitle,await pages.dashboardPage.getPageHeaderParentLocator().getByText('Time',{exact:true}).first().innerText());
    });

    /**
     * @description: Verify the user is able to view "Quick Launch" sub module in dashboard page.
     * @TestcaseID DB_TC_10
     * 
     */
    test('Verify the user is able to view "Quick Launch" sub module in dashboard page.',{tag:'@sanity'},async({})=>{
      console.log(test.info().title);
      expect(await pages.dashboardPage.getDashboardWidgetTitle().getByText('Quick Launch').isVisible()).toBeTruthy();
    });

    /**
     * @description: Verify the user is able to redirect to assign leave page from "Quick Launches" sub module in dashboard page.
     * @TestcaseID DB_TC_11
     */
    test('Verify the user is able to redirect to assign leave page from "Quick Launches" sub module in dashboard page.',{tag:'@regression'},async({})=>{
      console.log(test.info().title);
      await pages.dashboardPage.getLocatorsUntillItVisible(await pages.dashboardPage.getQuickLaunchParentLocator().getByTitle('Assign Leave').first());
      await pages.dashboardPage.verifyPageHeaderTitle(DashboardPage.leaveText);
    });

    /**
     * @description: Verify the user is able to redirect to leave list page from "Quick Launches" sub module in dashboard page.
     * @tesscaseID DB_TC_12
     */
    test('Verify the user is able to redirect to leave list page from "Quick Launches" sub module in dashboard page.',{tag:'@regression'},async({})=>{
      console.log(test.info().title);
      await pages.dashboardPage.getLocatorsUntillItVisible(await pages.dashboardPage.getQuickLaunchParentLocator().getByTitle('Leave List').first());
      verifyEqual('Leave List',await pages.dashboardPage.getPageHeaderTableLocator().filter({hasText:'Leave List'}).textContent());
    });

    /**
     * 
     * @description: Verify the user is able to redirect to Timesheet page from "Quick Launches" sub module in dashboard page.
     * @testcaseID DB_TC_13
     */
    test('Verify the user is able to redirect to timesheet page from "Quick Launches" sub module in dashboard page.',{tag:'@regression'},async({})=>{
      console.log(test.info().title);
      await pages.dashboardPage.getLocatorsUntillItVisible(await pages.dashboardPage.getQuickLaunchParentLocator().getByTitle('Timesheets').first());
      verifyEqual(DashboardPage.timeText,await pages.dashboardPage.getPageHeaderParentLocator().filter({hasText:config.timePageTitle}).first().textContent());
    });

    /**
     * @description: Verify the user is able to redirect to apply leave page from "Quick Launches" sub module in dashboard page.
     * @testcaseID DB_TC_14
     */
    test('Verify the user is able to redirect to apply leave page from "Quick Launches" sub module in dashboard page.',{tag:'@regression'},async({})=>{
      console.log(test.info().title);
      await pages.dashboardPage.getLocatorsUntillItVisible(pages.dashboardPage.getQuickLaunchParentLocator().getByTitle('Apply Leave').first());
      verifyEqual(config.leavePageTitle,await pages.dashboardPage.getPageHeaderParentLocator().filter({hasText:config.leavePageTitle}).textContent());
    });

    /**
     * @description: Verify the user is able to redirect to My Leave page from "Quick Launches" sub module in dashboard page.
     * @testcaseID DB_TC_15
     */
    test('Verify the user is able to redirect to My Leave page from "Quick Launches" sub module in dashboard page.',{tag:'@regression'},async({})=>{
      console.log(test.info().title);
      await pages.dashboardPage.getLocatorsUntillItVisible(pages.dashboardPage.getQuickLaunchParentLocator().getByTitle('My Leave').first());
      verifyEqual(config.myLeavePageTitle,await pages.dashboardPage.getPageHeaderTableLocator().filter({hasText:config.myLeavePageTitle}).textContent());
    });

    /**
     * @description: Verify the user is able to redirect to My Timesheet page from "Quick Launches" sub module in dashboard page.
     * @testcaseID DB_TC_16
     */
    test('Verify the user is able to redirect to My Timesheet page from "Quick Launches" sub module in dashboard page.',{tag:'@regression'},async({})=>{
      console.log(test.info().title);
      await pages.dashboardPage.getLocatorsUntillItVisible(pages.dashboardPage.getQuickLaunchParentLocator().getByTitle('My Timesheet').first());
      verifyEqual(config.myTimesheetPageTitle,await pages.dashboardPage.getTimesheetHeaderLocator().filter({hasText:config.myTimesheetPageTitle}).textContent());
    });

    /**
     * @description: Verify the user is able to see "Buzz Latest Posts" sub module in dashboard page
     * @testcaseID DB_TC_17
     * 
     */
    test('Verify the user is able to see "Buzz Latest Posts" sub module in dashboard page.',{tag:'@e2e'}, async ({}) => {
      console.log(test.info().title);
      let flag = await checkElementIsVisible(pages.dashboardPage.getDashboardWidgetBody().getByText('Buzz Latest Posts'));
      expect(flag).toBeTruthy();
      expect(await pages.dashboardPage.getDashboardBuzzPostParentLocator().getByRole('separator').count()).toBeGreaterThanOrEqual(0);
    });


        
});