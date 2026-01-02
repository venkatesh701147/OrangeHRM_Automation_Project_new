import { expect, Locator, Page } from "@playwright/test";
import BasePage from "utils/BasePage";
import { config } from "utils/constants";
import { clickElement, fillInput } from "utils/errorHandling/genericActions";



export class MaintenancePage extends BasePage{
   
  constructor(public page: Page) {
    super(page);
  }
  
  getAdminAccessTitleLocator = ():Locator=> this.page.getByRole('heading', { name: 'Administrator Access'});
  getPastEmployeeParentLocator = ():Locator=> this.page.locator('div[class="oxd-input-group oxd-input-field-bottom-space"]');
  pastEmployeeLocator = ():Locator=> this.page.getByPlaceholder('Type for hints...');
  submitButtonLocator = ():Locator=> this.page.getByRole('button', { name: 'submit' });
  searchButtonLocator = ():Locator=> this.page.getByRole('button', { name: 'Search' });
  passwordLocator = ():Locator=>this.page.locator("input[name='password']");
  confirmLocator = ():Locator=>this.page.getByText(" Confirm ");
  getErrorMessageLocator = ():Locator=>this.page.locator("div[class='oxd-alert oxd-alert--error'] p");

  static readonly headerTitle = 'Maintenance';
  static readonly administratorTitle = 'Administrator Access';
  static readonly purgeRecords = ['Purge Records ','Employee Records','Candidate Records'];
  static readonly enterPastEmployeeName = 'Arun';
  static readonly errorMessage = 'Invalid credentials';
  static readonly textComponents = ['Purge Employee Records','Past Employee','Type for hints...','* Required','Search','Note'];

  async veriftyUserShouldNavigateToMaintenancePage():Promise<void>{
    await fillInput (this.passwordLocator(), config.password);
    await clickElement(this.confirmLocator());
    await this.verifyPageHeaderTitle(config.maintenancePageTitle);
  };

  async verifyPurgeRecordCompoments(components: string[]):Promise<void>{
    for (const text of components) {
      if(await this.page.getByText(text).isVisible()) {
        expect(await this.page.getByText(text).isVisible()).toBeTruthy();
        console.log(`Component ${text} is visible`);
      } else if(await this.page.getByPlaceholder(text).isVisible()) {
        expect(await this.page.getByPlaceholder(text).isVisible()).toBeTruthy();
        console.log(` ${text} --Component Place Holder is visible`);
      }else if(await this.page.getByRole('button', { name: text }).isVisible()){
        expect(await this.page.getByRole('button', { name: text }).isVisible()).toBeTruthy();
        console.log(` ${text} --Component Button is visible`);
      }  else {  
        throw new Error(`Component ${text} is not visible`);
      }
    }
  }
}






