import { Page, expect } from "@playwright/test";
import LeaveDetails from "testDataInterfaces/LeaveDetails";
import BasePage from "utils/BasePage";
import { clickElementIsVisible, fillInput, getText,getRandomIndex, getCurrentDateInYYYYDDMM} from "utils/errorHandling/genericActions";

export default class LeavePage extends BasePage {
    constructor(public page: Page) {
        super(page);
    }

    getLeavePageLocator = () => this.page.locator("span[class='oxd-text oxd-text--span oxd-main-menu-item--name']").getByText('Leave');
    getApplyLeaveButtonLocator = () => this.page.locator("a.oxd-topbar-body-nav-tab-item").filter({ hasText: 'Apply' });
    getLeaveTypeDropdownLocator = () => this.page.locator("div[class='oxd-select-text-input']");
    getLeaveTypeListLocator =() => this.page.locator("div[role='listbox']")
    getFromDateLocator = () => this.page.locator("input[placeholder='yyyy-dd-mm']").first();
    getToDateLocator = () => this.page.locator("input[placeholder='yyyy-dd-mm']").last();
    getCommentBoxLocator = () => this.page.locator(".oxd-textarea.oxd-textarea--active.oxd-textarea--resize-vertical");
    getSubmitButtonLocator = () => this.page.getByRole('button', { name: 'Apply' });
    getLeaveBalanceLocator = () => this.page.locator("div[class='oxd-table-header-cell oxd-padding-cell oxd-table-th']").getByText('Leave Balance (Days)')
    getMyLeavePageLocator = () => this.page.locator("span[class='oxd-text oxd-text--span oxd-main-menu-item--name']").getByText('My Leave');

    async navigateToLeaveModule(){
        await clickElementIsVisible(this.getLeavePageLocator());
    }

    async applyForLeave(details: LeaveDetails){
        await clickElementIsVisible(this.getApplyLeaveButtonLocator());
        const leaveselected = await this.selectLeaveType();
        await fillInput(this.getFromDateLocator(), getCurrentDateInYYYYDDMM());
       // await fillInput(this.getFromDateLocator(), details.fromDate);
        await fillInput(this.getToDateLocator(), getCurrentDateInYYYYDDMM());
        //await fillInput(this.getFromDateLocator(), details.toDate);
        await fillInput(this.getCommentBoxLocator(), details.comment);
        await clickElementIsVisible(this.getSubmitButtonLocator());

     return {
        leave : leaveselected,
     } 
    }
    

    async verifyLeaveBalance(details: LeaveDetails): Promise<void> {

        await clickElementIsVisible(this.getLeavePageLocator());
        const leaveBalance = await getText(this.getLeaveBalanceLocator());
        expect(leaveBalance.trim()).toEqual(details.expectedBalance);
    }

    async selectLeaveType(): Promise<string> {
        
        await clickElementIsVisible(this.getLeaveTypeDropdownLocator());
        const leaveTypeList = this.getLeaveTypeListLocator();
        const leaveTypeOptions = leaveTypeList.locator('.oxd-select-option span');
        const randomOption = leaveTypeOptions.nth(getRandomIndex(await leaveTypeOptions.count()));
        const selectedValue = await getText(randomOption);
        await randomOption.click();
        console.log(`Final selected leave type: ${selectedValue}`);
        return selectedValue;
    }
    
    
}