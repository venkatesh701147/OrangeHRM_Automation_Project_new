import {  Locator, Page } from "@playwright/test";
import BasePage from "utils/BasePage";
import { getText } from "utils/errorHandling/genericActions";

export class AdminPage extends BasePage{
   
    constructor(public page:Page){
        super(page);
    }

    getAddLocationLocators= ()=> this.page.getByPlaceholder('Type here ...');
    getAddButtonLocator = ()=> this.page.locator('div').getByRole('button',{name:' Add '});
    getSearchButtonLocator = ()=> this.page.locator('div').getByRole('button',{name:' Search '});
    getSaveButtonLocator = ()=> this.page.locator('div').getByRole('button',{name:' Save '});
    getCancelButtonLocator = ()=> this.page.locator('div').getByRole('button',{name:' Cancel '});
    getResetButtonLocators  = ()=> this.page.locator("button[class='oxd-button oxd-button--medium oxd-button--ghost']");
    getOrganizationDropdownLocator =()=>this.page.locator("ul.oxd-dropdown-menu li a");
    getCountryDropdownButton = ()=>  this.page.locator("div[class='oxd-select-text--after']");
    getCountryParentLocator =()=> this.page.locator("div.oxd-select-wrapper"); 
    fillLocationFormLocator = ()=> this.page.getByPlaceholder('Type here ...')
    deleteButtonlocator = ()=>this.page.getByRole('button',{name:' Yes, Delete '});
    toastMessageLoactor=()=>this.page.locator(".oxd-toast-content--success p.oxd-text--toast-message");

    locationHeaderLocator = ()=>this.page.locator("div[class='oxd-table-filter']");
    getModuleNameEnableLocator = ()=>this.page.locator("div[class='orangehrm-module-field-row'] p");
    getModuleEnabledButtonLocator = ()=>this.page.locator("div[class='oxd-switch-wrapper']");

    static readonly menuList = ['User Management ','Job ','Organization ','Qualifications ','Nationalities','Corporate Branding','Configuration '];
    static readonly formData = ['Test Automation','Hyderabad','UP','300012','9452810986','3252315']
    static readonly sytemUserData = ['Admin','ESS']

    /**
     * 
     * @description: selectTopBarNavDropdownMenuItem function is used to get top bar navigation menu for any Page
     */
    async selectTopBarNavDropdownMenuItem(element:Locator,menuitem:string){
        const topBarMenuList = element;
        for(let index=0 ; index < await topBarMenuList.count() ; index++){
            if(await getText(topBarMenuList.nth(index))===menuitem){
                console.log(await getText(topBarMenuList.nth(index))+' dropdown button is Clicked Here...');
                await topBarMenuList.nth(index).click({force:true});
            }
        }
    }
    /**
     * 
     * @description: select From Dropdown function is used to select value from Country dropdown
     */

    async selectFromDropdown(value: string) {

        await this.getCountryParentLocator().getByRole('listbox').getByText(value).hover();
        await this.getCountryParentLocator().getByRole('listbox').getByRole('option').getByText(value).last().scrollIntoViewIfNeeded({ timeout: 2000 });
        if(value.length===(await this.getCountryParentLocator().getByRole('listbox').getByRole('option').getByText(value).last().innerText()).length){
            await this.clickOnLocator(this.getCountryParentLocator().getByRole('listbox').getByRole('option').getByText(value).last());
        }
        else{console.log('Element is not visible');}
    }
    /**
     * @description: fillFormData function is used to create location details
     */
    async fillFormData(){
        const locators=this.fillLocationFormLocator();
        let num =AdminPage.formData.length;
        for(let index=0;index<num;index++){
            await locators.nth(index).fill(AdminPage.formData[index]);
            if(index===0){await locators.nth(index).fill(AdminPage.formData[index]+Math.floor(Math.random()*1000));}
            console.log('Entering data... '+AdminPage.formData[index])
        }
    }

    async createLocationDetails(){
        await this.clickOnLocator(this.getTopBarNavMenu().getByText('Organization'));
        await this.clickOnLocator(this.page.getByText('Locations'));
        await this.getAddButtonLocator().click();
        await this.fillFormData();
        await this.clickOnLocator(this.getCountryDropdownButton());
        await this.selectFromDropdown("India");
        await this.clickOnLocator(this.getSaveButtonLocator());
    }

    
    
}