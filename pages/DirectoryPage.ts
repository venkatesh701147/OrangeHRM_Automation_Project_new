import { Page } from "@playwright/test";
import BasePage from "utils/BasePage";

export class DirectoryPage extends BasePage{
    
    constructor(public page:Page){
        super(page);
    }

    getDirectoryParentLocator = ()=> this.page.locator("div[class='oxd-table-filter']");
    getSreachFieldLocators = ()=> this.page.locator("div[class='oxd-input-group oxd-input-field-bottom-space']");
    getRecordLocator = ()=> this.page.locator("div[class='oxd-grid-4'] p[class='oxd-text oxd-text--p orangehrm-directory-card-header --break-words']");
    getRecordFoundLocator = ()=> this.page.locator("span[class='oxd-text oxd-text--span']");
    getTextFieldParentLocator = ()=> this.page.locator("div[class='oxd-autocomplete-wrapper']");
    readonly searchFieldNames = ['Employee Name','Job Title','Location'];
    readonly searchFieldValues = 'Ranga  Akunuri ';

}