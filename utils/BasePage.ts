import { expect, Locator, Page } from "@playwright/test";
import { fillInput } from "./errorHandling/genericActions";
import { names } from "./constants";

export default class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  getHeaderTextLocator = (elementName:string):Locator=> this.page.getByRole('heading', { name: elementName });
  getMainMenuLocator = ()=> this.page.locator("ul[class='oxd-main-menu']");
  getPageHeaderParentLocator = ()=> this.page.locator("span[class='oxd-topbar-header-breadcrumb'] h6");
  getTopBarNavMenu = ()=>this.page.locator("nav[role='navigation'] li span[class='oxd-topbar-body-nav-tab-item']");
  getTopBarNavMenuItems = ()=>this.page.locator("nav[class='oxd-topbar-body-nav'] li");
  getMenuModulesEnable = ()=>this.page.locator("div.orangehrm-module-field-row");
  getMenuModulesCheckboxLocator = ()=>this.page.locator("div.oxd-switch-wrapper");
  getMenuItemTitles =()=>this.page.locator("li a span");
  getConfigurationMenuItems =()=>this.page.locator("li a[role='menuitem']"); 
  getCandidateParentInputLocator = () => this.page.locator("div[class='oxd-input-group oxd-input-field-bottom-space']")

  /**
   * This function iterates through list of menu items and selects
   * the one which matches given item as an argument
   * @param item to be matched with list of menu items available
   */
  async selectItemFromMainMenu(item : string){
    const menuItems = this.getMainMenuLocator().locator("span[class='oxd-text oxd-text--span oxd-main-menu-item--name']").getByText(item);
    await menuItems.first().waitFor({ state: 'visible' });
    const totalMenuItems = await menuItems.count();
    console.log(`Total menu items found: ${totalMenuItems}`);     
    for (let menuIndex = 0; menuIndex < totalMenuItems; menuIndex++){
      const eachMenuItem = menuItems.nth(menuIndex);
      const menuItemText = (await eachMenuItem.textContent())?.trim(); 
      console.log(`Menu item ${menuIndex}: ${menuItemText}`);
      if (menuItemText === item) {
        console.log(`Clicking on menu item: ${menuItemText}`);
        await this.clickOnLocator(eachMenuItem);
        console.log(`Clicked on menu item: ${menuItemText} and Navigated to Respective Page` );
        return;
      }else{
        await this.clickOnLocator(this.getTopBarNavMenu().last());
      await this.clickOnLocator(this.getConfigurationMenuItems().getByText('Modules'));
      expect((await this.verifyElementIsChecked(await this.getMenuModulesEnable())).length).toEqual(11);
      }
      throw new Error(`Menu item "${item}" not found in the main menu.`);
    }
  }

   /** This function fills in the full name (First, Middle, and Last) fields
   * @param firstName - First name of the candidate
   * @param middleName - Middle name of the candidate (optional)
   * @param lastName - Last name of the candidate
   */
  async enterFullName(firstName: string, middleName: string, lastName: string) {
    await fillInput(this.getCandidateParentInputLocator().getByPlaceholder("First Name"), firstName);
    await fillInput(this.getCandidateParentInputLocator().getByPlaceholder("Middle Name"), middleName);
    await fillInput(this.getCandidateParentInputLocator().getByPlaceholder("Last Name"), lastName);
  }
  
  async verifyCheckBoxesAreEnabledInAdmin():Promise<number>{
    const len:number = 11;
    const menuItems =await this.page.getByRole('checkbox');
    for(let menuIndex = 0; menuIndex < await menuItems.count();menuIndex ++){
      if(await menuItems.count()===len){
        if(!menuItems.nth(menuIndex).isChecked()){
          console.log(await menuItems.nth(menuIndex).textContent()+ ' Module features is enabled');
          await menuItems.nth(menuIndex).check();
        }
      }
    }
    return menuItems.count();
  }

  /**
   * Verifies that an element is interactable or not
   */
  async clickOnElement(element: string) {
    try {
      if(this.page.locator(element).isVisible()){
        await this.page.waitForTimeout(2000)
        const textContent = await this.page.locator(element).textContent();
        await this.page.locator(element).click();
        console.log(`${textContent} is clicked successfully`);
      }
    } catch (error) {
      console.error("Element not interactable or not clickable:", error);
    }
  }

  async clickOnLocator(element: Locator) {
      if(element.isVisible()){
        const textContent = await element.textContent();
        console.log(`${textContent} is clicked successfully`);
        await element.click({force:true});
      } else {
      console.log("Element not interactable or not clickable");
    }
  }

  async getTextContent(element: string):Promise<string> {
    try {
      await this.page.waitForTimeout(2000)
      if(this.page.locator(element).isVisible()){
        const textContent = await this.page.locator(element).textContent();
        await this.page.locator(element).click();
        console.log(`${textContent} is clicked successfully`);
        return textContent;
      }
    } catch (error) {
      console.error("Element not interactable or not clickable:", error);
    }
  }

  /**
   * @Function verifies that Once User navigates the respective page Header Title of each Page
   * @param element Verifies element is available in page Header
   */
  async verifyPageHeaderTitle(element:string){
    for (var index = 0; index < names.length; index++) {
      if(names[index]===element){
        const headerTitle = await this.getPageHeaderParentLocator();
        if(await headerTitle.first().isVisible()){  
          expect(await headerTitle.first().textContent()).toContain(element);
          console.log('Actual Page Header title is--> '+await headerTitle.first().textContent()+ ' and '+ 'Expected Page Header title is--> '+names[index]);
        }else{console.error('Page Header title not available');}
      }  
    }       
  }
  /**
   * 
   * @param element need to be verified wheter it is visible or not
   * @returns array the elements is checked or not
   */

  async verifyElementIsChecked(element:Locator):Promise<string[]>{
    let list:Array<string>=[];
    console.log('Modules available in Admin Page is --> '+ await element.count());
    for(let index=0 ; index<await element.count() ; index++){
      if(element.getByRole('checkbox').nth(index).isChecked()){
        list.push(await element.locator('p').nth(index).textContent());
        console.log(await this.getMenuModulesEnable().locator('p').nth(index).textContent()+ ' Element is checked');
      }else{
        element.getByRole('checkbox').nth(index).check();
        list.push(await element.locator('p').nth(index).textContent());
        console.log(await this.getMenuModulesEnable().locator('p').nth(index).textContent()+ ' Element is not checked');
      }
      if(list.length===await element.count()){
        console.log('All elements are checked --> Test Case Passed');}
    }
    return list;
  }

  /**
   * 
   * @description: select From Dropdown function is used to select value from Country dropdown
   * @param element: Locator of the element in which value needs to be selected
   * @param value: Value to be selected from the dropdown
   * 
   */

  async selectGenericTextFromDropdown(element:Locator,value: string) {

    await element.getByRole('listbox').getByText(value).hover();
    await element.getByRole('listbox').getByRole('option').getByText(value).last().scrollIntoViewIfNeeded({ timeout: 2000 });
    if(value.length===(await element.getByRole('listbox').getByRole('option').getByText(value).last().innerText()).length){
        await this.clickOnLocator(element.getByRole('listbox').getByRole('option').getByText(value));
    }
    else{console.log('Element is not visible');}
  }


  
}
