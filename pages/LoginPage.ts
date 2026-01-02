import { Page, expect} from '@playwright/test';
import { LoginDetails } from '../testDataInterfaces/LoginDetails';
import { navigateToUrl, verifyElementVisible, fillInput } from 'utils/errorHandling/genericActions';
import { ErrorMessages } from 'utils/errorHandling/errorHandler';
import { config } from 'utils/constants';
import BasePage from 'utils/BasePage';


export class LoginPage extends BasePage{

  constructor(public page: Page) {
    super(page);
  }
  
  /**
   * Page Locators defined here
   */
  // #loginLogo() => this.page.locator('.orangehrm-login-title');


  private readonly selectors = {

   loginLogo: '.orangehrm-login-title',
    orangeHRMLogo: "img[alt='company-branding']",
    usernameInput : "input[name='username']",
    passwordInput : "input[name='password']",
    loginBtn : "button[type='submit']",
    forgotPassword: "div[class='orangehrm-login-forgot'] p",
    resetPassword: "h6.orangehrm-forgot-password-title",
    cancelButton: "button[type='button']",
    resetPasswordButton: "button[type='submit']",
    landingPage: "div[class='oxd-topbar-header-title']",
    invalidCrediatialLocator :"p[class='oxd-text oxd-text--p oxd-alert-content-text']"
  };
  /**
   * 
   * @Getter: reads private locators using getter 
   */
  public async getLoginLogoSelectors():Promise<string>{
    return this.selectors.loginLogo;
  }
  
  public async getOrangeHRMLogoSelectors():Promise<string>{
    return this.selectors.orangeHRMLogo;
  }
  public async getUsernameInputSelectors():Promise<string>{
    return this.selectors.usernameInput;
  }
  
  public async getPasswordInputSelector():Promise<string>{
    return this.selectors.passwordInput;
  }
  public async getloginBtnSelector():Promise<string>{
    return this.selectors.loginBtn;
  }
  public async getInvalidCrediatialLocator():Promise<string>{
    return this.selectors.invalidCrediatialLocator;
  }
  public async getLandingPageLocator():Promise<string>{
    return this.selectors.landingPage;
  }

  /**
   * This function will navigate to the application Login Page
   */

  async navigateToLogin() {
    await navigateToUrl(this.page, config.baseUrl);
  }

   /**
   * Method to check if the login page is displayed
   */
   async isLoginPageDisplayed(): Promise<boolean> {
    try {
      const isLoginLogoVisible = await this.page.locator(this.selectors.loginLogo).isVisible();
      const isOrangeHRMLogoVisible = await this.page.locator(this.selectors.orangeHRMLogo).isVisible();
      return isLoginLogoVisible && isOrangeHRMLogoVisible;
    } catch (error) {
      console.error("Error verifying if the login page is displayed:", error);
      return false;
    }
  }

  /**
   * @description : This Function is login into application 
   * @param userName 
   * @param password 
   */

  async loginToApplication(user:string,secret:string){

    if(this.page.locator(await this.getUsernameInputSelectors()).isEnabled()){
      await this.page.locator( await this.getUsernameInputSelectors()).fill(user)
      console.log('UserName text field is Enabled and username is filled')
    }
    if(this.page.locator( (await this.getPasswordInputSelector())).isEnabled()){
      await this.page.locator((await this.getPasswordInputSelector())).fill(secret)
      console.log('Password text field is Enabled and Password is filled')
    }
    if(await this.page.locator(await this.getloginBtnSelector()).isEnabled() && this.page.locator(await this.getloginBtnSelector()).isVisible()){
      this.page.locator(await this.getloginBtnSelector()).click();
      console.log('Clicked on LoginButton Successfully')
      if(await this.page.locator(await this.getInvalidCrediatialLocator()).isVisible()){
        console.log('<--- Invalid credentials, Please Provide Valid Credentials --->')
      }
      else{
        console.log('User logged in Successfully')
      }
    }
    else{console.log('Navigation failed to OrangeHRM application')}
  
    
  }
  /**
   * This function will verify the Login Page
   */

  async verifyLogosInLoginPage() {
    await verifyElementVisible(this.page.locator(this.selectors.orangeHRMLogo), ErrorMessages.logoNotVisible);
    await verifyElementVisible(this.page.locator(this.selectors.loginLogo), ErrorMessages.logoNotVisible);
  }

  async enterUserDetails(details: Pick<LoginDetails, 'username'>) {
   await fillInput(this.page.locator(this.selectors.usernameInput), details.username);
  
  }

  async verifyUserNameText(expectedText: string) {
    try {
     await expect(this.page.locator(this.selectors.usernameInput)).toHaveValue(expectedText);
    } catch (error) {
      throw new Error(ErrorMessages.usernameTextError);
    }
  }

  async enterPasswordDetails(details: Pick<LoginDetails, 'password'>) {
    await fillInput(this.page.locator(this.selectors.passwordInput), details.password,);

  }

  async verifyPasswordText(expectedText: string) {
    try {
      await expect(this.page.locator(this.selectors.passwordInput)).toHaveValue(expectedText);
    } catch (error) {
      throw new Error(ErrorMessages.passwordTextError);
    }
  }

  async verifyLoginButtonAndForgotPasswordOption() {
    await verifyElementVisible(this.page.locator(this.selectors.loginBtn), ErrorMessages.loginButtonError);
    await verifyElementVisible(this.page.locator(this.selectors.forgotPassword), ErrorMessages.forgotPasswordError);
  }
  
  async enterLoginDetails(details: LoginDetails) {
    try {
    await this.enterUserDetails(details);
    await this.enterPasswordDetails(details);
    await this.page.click(this.selectors.loginBtn);
    } catch (error) {
      throw new Error(ErrorMessages.loginButtonClickError)
  }
}

  async clickOnForgotPasswordButton() {
    try {
      await this.page.click(this.selectors.forgotPassword);
    } catch (error) {
      throw new Error(ErrorMessages.forgotPasswordError);
  }
}

  async verifyResetPasswordPage() {
    await verifyElementVisible(this.page.locator(this.selectors.resetPassword), ErrorMessages.resetPasswordError);
  }

  async verifyResetUserName() {
    await verifyElementVisible(this.page.locator(this.selectors.usernameInput), ErrorMessages.resetUserNameError);
  }

  async verifyCancelButton() {
    await verifyElementVisible(this.page.locator(this.selectors.cancelButton), ErrorMessages.cancelButtonError);
  }

  async clickOnCancelButton() {
    try {
      await this.page.click(this.selectors.cancelButton);
    } catch (error) {
      throw new Error(ErrorMessages.cancelClickError)
    }
  }

  async clickOnResetButton() {
    try {
      await this.page.click(this.selectors.resetPasswordButton)
    } catch (error) {
      throw new Error(ErrorMessages.resetPasswordError);
    }
  }

  async verifyLandingPage() {
    await verifyElementVisible(this.page.locator(this.selectors.landingPage),ErrorMessages.landingPageError);
  }

  /**
 * Verify if the invalid credentials message appears
 * @param expectedErrorMessage : Expected error message string
 */
async verifyInvalidLoginMessage() {
  const errorLocator = this.page.locator(this.selectors.invalidCrediatialLocator);
  await verifyElementVisible(errorLocator, ErrorMessages.loginButtonClickError);
 
}
}

