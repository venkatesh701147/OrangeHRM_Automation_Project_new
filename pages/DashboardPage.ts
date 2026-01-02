import { Locator, Page } from "@playwright/test"
import BasePage from "../utils/BasePage"

export class DashboardPage extends BasePage {
        
    constructor(page : Page){
        super(page)
    }

    /**
     * Page Locators defined in here
     */
    getDashboardHeaderTitleLocator = ()=> this.page.getByRole('heading',{name:'Dashboard'});
    getMenuArrowButtonLocator =  ()=> this.page.getByRole('button',{name:'none'});
    getDashboardFeatureLocator   =  ()=> this.page.locator( "a[class='oxd-main-menu-item active']");
    getTimeAtWorkLocator =  ()=> this.page.getByText(DashboardPage.timeAtWork);
    getStopWatchLocator =  ()=> this.page.locator("i[class='oxd-icon bi-stopwatch']");
    getMyActionsLocator =  ()=> this.page.getByText("My Actions");
    getApplyLeaveLocator = ()=> this.page.getByTitle('Apply Leave');
    getLeaveHeaderTitleLocator =  ()=> this.page.getByText("Leave");
    getPageHeaderTableLocator =  ()=> this.page.locator("div[class='oxd-table-filter-header'] h5");
    getTimesheetHeaderLocator = ()=> this.page.locator("div[class='orangehrm-timesheet-header--title'] h6");

    getDashboardWidgetBody = ()=>this.page.locator("div[class='oxd-grid-item oxd-grid-item--gutters orangehrm-dashboard-widget']");
    getDashboardWidgetTitle = ()=>this.page.locator("div.orangehrm-dashboard-widget-header");
    getMyActionsToDoParentLocator = ()=> this.page.locator("div[class='orangehrm-todo-list-item'] p");
    getQuickLaunchParentLocator = ()=> this.page.locator("div[class='orangehrm-dashboard-widget-body']");
    getDashboardBuzzPostParentLocator = ()=> this.page.locator("div[class='oxd-grid-1 orangehrm-buzz-widget'] hr");
    getBuzzPostHeaderTitleLocator = (): Locator => this.page.locator("div[class='orangehrm-buzz-widget-header']");
    getAttendanceCardBarLocator = ()=> this.page.locator("div[class='orangehrm-attendance-card-bar']");
    
    /**
     * Static values to enter data 
     */
    static readonly dashboard = 'Dashboard';
    static readonly timeAtWork = 'Time at Work';
    static readonly myActions = 'My Actions'; 
    static readonly leaveText = 'Leave';
    static readonly timeText  = 'Time';
    static readonly attendanceHeader = 'Attendance';
    static readonly widgetTitles = ["Time at Work", "My Actions", "Quick Launch", "Buzz Latest Posts", "Employees on Leave Today", "Employee Distribution by Sub Unit", "Employee Distribution by Location"];

    /**
     * 
     * @param Verify's and validate that string is visible or not
     * @returns If Element is visible return Locator
     */
    async getLocatorsUntillItVisible(element:Locator){
        if(!element.isVisible()){
            await element.scrollIntoViewIfNeeded({ timeout: 2000 })
            await element.click();
        }else{ 
            console.log(await element.innerText()+ ' Element is visible');
            await element.click();
        }
    }

    /**
     * 
     * @param Verify's and validate that widget of dashboard module is visible or not
     * @returns If Element is visible return Innertext of each widget in Array
     */
    async getWidgetTitles():Promise<string[]>{
        let widgetList:Array<string>=[]; ;
        const widgetItems =this.getDashboardWidgetTitle();
        for(let widgetIndex = 0; widgetIndex < await widgetItems.count();widgetIndex ++){
            if(!widgetItems.nth(widgetIndex).isVisible()){
                widgetItems.nth(widgetIndex).scrollIntoViewIfNeeded({ timeout: 5000 });
                 widgetList.push(await widgetItems.locator('p').nth(widgetIndex).textContent());
            }else{
                widgetList.push(await widgetItems.locator('p').nth(widgetIndex).textContent());
            }
        }
        return widgetList;
    }

}
