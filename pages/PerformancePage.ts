import { Locator, Page } from "@playwright/test";
import BasePage from "utils/BasePage";
import { clickElementIsVisible, getText } from "utils/errorHandling/genericActions";

export class PerformancePage extends BasePage {
        
    constructor(page : Page){
        super(page)
    }

    getPageTitleLocator = () => this.page.locator("span[class='oxd-text oxd-text--span oxd-main-menu-item--name']").getByText('Performance');
    getRecordFromMyReview =()=>this.page.locator("div[class='oxd-table-header-cell oxd-padding-cell oxd-table-th']");
    getManagReviewsDropdownLocator =()=>this.page.locator("ul.oxd-dropdown-menu li a");

    static readonly myReview :'My Reviews';
    static readonly employeeReview :'Employee Reviews';
    static readonly manageReview : 'Manage Reviews';
    static readonly recordTable = ["EmployeeAscendingDescending", "Job Title", "Sub Unit", "Review PeriodAscendingDescending", "Due DateAscendingDescending", "Review StatusAscendingDescending", "Actions"];
    

    async navigateToRecruitment() {
            await clickElementIsVisible(this.getPageTitleLocator());
    }
    async selectTopBarNavDropdownMenuItem(locator:Locator,menuitem:string){
        const topBarMenuList = locator;
        for(let index=0 ; index < await topBarMenuList.count() ; index++){
            if(await getText(topBarMenuList.nth(index))===menuitem){
                console.log(await getText(topBarMenuList.nth(index))+' dropdown button will Click Here...');
                await topBarMenuList.nth(index).click({force:true});
            }
        }
    }
    
    async selectFromDropdown(input:string){
        const dropdownList = this.getManagReviewsDropdownLocator();
        let num =await dropdownList.count();
        for(let index=0;index<num;index++){
            if(await getText(dropdownList.nth(index))===input){
                console.log(" Provided input is ... "+await getText(dropdownList.nth(index)))
                dropdownList.nth(index).click({force:true});
            }
        }
    }
}