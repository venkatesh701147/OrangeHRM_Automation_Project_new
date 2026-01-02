import { Page} from "@playwright/test";
import BasePage from "../../utils/BasePage";
import { getText, clickElementIsVisible, checkElementIsVisible } from "utils/errorHandling/genericActions";

export default class RecruitmentPage extends BasePage {


    constructor(public page: Page) {
        super(page);
    }

    static readonly candidates = "Candidates";
    static readonly subModule = {
        pageTitle: "Recruitment",
        addCandidate: "Add Candidate",
        addVacancy: "Add Vacancy",
        applicationStage: "Application Stage"
    };

    /**
     * Page Locators defined here
     */
    getPageTitleLocator = () => this.page.locator("span[class='oxd-text oxd-text--span oxd-main-menu-item--name']").getByText('Recruitment');
    getMainMenuLocator = () => this.page.locator("ul.oxd-main-menu span").filter({ hasText: 'Recruitment' });
    getRecruitmentheaderTitleLocator = () => this.page.getByRole('heading', { name: 'Recruitment' });
    getMenuItemTitlesLocator = () => this.page.getByRole('menuitem');
    getTopBarLocator = () => this.page.getByRole('navigation', { name: 'Topbar Menu' });
    getTabItemTitlesLocator = () => this.page.getByRole('tab');
    getCandidateTableFilterHeaderLocator = () => this.page.locator(".oxd-table-filter-header");
    getAddBtnLocator = () => this.page.locator("button[type='button']").locator("i[class='oxd-icon bi-plus oxd-button-icon']");
    getCandidateTableLocator = () => this.page.locator('div[role="table"]').getByText('Vacancy');
    getSearchBtnLocator = () => this.page.getByRole('button', { name: 'search' });
    getResetBtnLocator = () => this.page.getByRole('button', { name: 'reset' });
    getRecordCountTextLocator = () => this.page.getByText(/Records Found/);
    getMainTitleLocator = () => this.page.locator(".oxd-text.oxd-text--h6.orangehrm-main-title");
    getCancelBtnLocator = () => this.page.getByRole('button', { name: 'cancel' });
    getSaveBtnLocator = () => this.page.getByRole('button', { name: 'save' });

    /**
     * This method navigates to the Recruitment page.
     */
    async navigateToRecruitment() {
        await clickElementIsVisible(this.getPageTitleLocator());
    }

    /**
     * This method retrieves the active page title.
     * @returns The title of the active page.
     */
    async getActivePageTitle(): Promise<string> {
        const titleLocator = this.getPageTitleLocator();
        await titleLocator.waitFor({ timeout: 60000 });
        return await getText(titleLocator);
    }

    /**
     * This method clicks on the "Add" button.
     */
    async clickElementIsVisible() {
        await clickElementIsVisible(this.getAddBtnLocator());
    }

    /**
     * This method clicks on the "Add" button.
     */
    async clickOnAddButton() {
        await clickElementIsVisible(this.getAddBtnLocator());
    }

    /**
     * This method retrieves the main title text of the page.
     * @returns The text of the main title.
     */
    async getMainTitle() {
        return await getText(this.getMainTitleLocator());
    }

    /**
     * This method verifies that common page elements (Search, Reset, Add buttons) are visible on both the Candidates and Vacancies pages.
     */
    async verifyCommonPageElements() {
        await checkElementIsVisible(this.getSearchBtnLocator());
        await checkElementIsVisible(this.getResetBtnLocator());
        await checkElementIsVisible(this.getAddBtnLocator());
    }

    /**
     * This method verifies the components on the Candidate page, such as table filter header, table, and record count.
     */
    async verifyCandidatePageComponents() {
        await checkElementIsVisible(this.getCandidateTableFilterHeaderLocator());
        await checkElementIsVisible(this.getCandidateTableLocator());
        await this.verifyCommonPageElements();
        await checkElementIsVisible(this.getRecordCountTextLocator());
    }

    /**
     * This method verifies the components on the "Add New Candidate" page, such as main title, Cancel, and Save buttons.
     */
    async verifyAddNewCandidatePageComponents() {
        await checkElementIsVisible(this.getMainTitleLocator());
    }

    async verifyCommonPageElementsforAdd (){
        await checkElementIsVisible(this.getCancelBtnLocator());
        await checkElementIsVisible(this.getSaveBtnLocator());
    }    
    
}
    
