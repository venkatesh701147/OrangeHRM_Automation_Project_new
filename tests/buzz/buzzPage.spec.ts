import { expect } from "@playwright/test";
import { BuzzPage } from "pages/BuzzPage";
import { LoginPage } from "pages/LoginPage";
import { config } from "utils/constants";
import { checkElementIsVisible } from "utils/errorHandling/genericActions";
import BuzzPageDetails from "../../testData/JsonFiles/buzzPagePost_details.json"
import { test } from "utils/fixtures";

/**
 * @description OrangeHRM Buzz's Page Tests
 */
test.describe('OrangeHRM Buzz Page Tests scripts', () => {

  let pages : { loginPage : LoginPage, buzzPage : BuzzPage}
        
    /**
     * @description : Verify that user able navigate to Buzz Page 
     *  
     */
    test.beforeEach('Navigate to browser and launch url before each test script',async({testBase})=>{
      pages = await testBase.initializeTest(LoginPage,BuzzPage);
      await testBase.launchUrl(config.baseUrl);
      const page = testBase.getPage();
      expect(page.url()).toContain(config.baseUrl);
      await pages.loginPage.loginToApplication(config.username,config.password);
    });

    /**
     * @description: Verify the user is able to see Buzz page
     * @testcaseID: BUZZ_TC_01
     */
    test('Verify the user is able to see Buzz page',{tag:'@sanity'} ,async({})=>{
      console.log(test.info().title);
      await pages.buzzPage.selectItemFromMainMenu(config.buzzPageTitle);
      await pages.buzzPage.verifyPageHeaderTitle(config.buzzPageTitle);
    });

    /**
     * @description: Verify the user should able to see all the components in the Buzz page
     * @testcaseID: BUZZ_TC_02
     */
    test('Verify the user should able to see all the components in the Buzz page',{tag:'@regression'},async({})=>{
      console.log(test.info().title);
      await pages.buzzPage.selectItemFromMainMenu(config.buzzPageTitle);
      expect(await checkElementIsVisible(pages.buzzPage.recentPostLocator())).toBeTruthy();
      expect(await checkElementIsVisible(pages.buzzPage.likedPostLocator())).toBeTruthy();
      expect(await checkElementIsVisible(pages.buzzPage.recentPostLocator())).toBeTruthy();
    });

    /**
     * @description: Verify the user should able to create Buzz post and Validate post title
     * @testcaseID: BUZZ_TC_03
     * 
     */
    test(' Verify the user should able to create Buzz post and Validate post title',{tag:'@e2e'},async()=>{
      console.log(test.info().title);
      await pages.buzzPage.selectItemFromMainMenu(config.buzzPageTitle);
      expect(await pages.buzzPage.getBuzzHeaderLocator().isVisible()).toBeTruthy();
      let flag = await pages.buzzPage.createUserPost(BuzzPageDetails);
      expect(flag).toBeTruthy();
      await checkElementIsVisible(pages.buzzPage.checkPostTitleLocator());
    });

});  

