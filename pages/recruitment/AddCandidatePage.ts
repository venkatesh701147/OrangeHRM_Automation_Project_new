import { Page } from "@playwright/test";
import BasePage from "../../utils/BasePage";
import { getText, clickElementIsVisible, fillInput, getRandomIndex, getCurrentDateInYYYYDDMM, checkElementIsVisible } from "utils/errorHandling/genericActions";
import CandidateDetails from "../../testDataInterfaces/CandidateDetails";

export default class AddCandidatePage extends BasePage {
    constructor(public page: Page) {
        super(page);
    }

    /**
     * Page Locators defined here
     */
    getEmailFieldLocator = () => this.page.getByPlaceholder('Type here').first();
    getContactFieldLocator = () => this.page.locator("input[placeholder='Type here']").last();
    getjobTitleDropdownLocator = () => this.page.locator("div[class='oxd-select-text-input']");
    getVacancyListLocator = () => this.page.getByRole('listbox');
    getNotesInputLocator = () => this.page.locator("textarea[placeholder='Type here']");
    getKeywordsInputLocator = () => this.page.locator("input[placeholder='Enter comma seperated words...']");
    getdateOfApplicationLocator = () => this.page.getByPlaceholder("yyyy-dd-mm");
    getPageHeadingLocator = () => this.page.locator("h6.oxd-text.oxd-text--h6.orangehrm-main-title").filter({ hasText: 'Application Stage' });
    getSaveBtnLocator = () => this.page.getByRole('button', { name: /save/i });
    getAllRecordsLocator = () => this.page.locator(".oxd-table");
    getConsentButtonLocator = () => this.page.locator("i.oxd-checkbox-input-icon");

    /**
     * This function enters the full candidate details and saves the information
     * @param candidateDetails - Candidate details such as name, email, contact number, etc.
     * @returns An object with the candidate's name, selected vacancy, and application date
     */
    async enterCandidateDetailsAndSave(candidateDetails: CandidateDetails) {
        await this.enterFullName(candidateDetails.firstName, candidateDetails.middleName, candidateDetails.lastName);
        const vacancySelected = await this.selectVacancy(candidateDetails.vacancy);
        await fillInput(this.getEmailFieldLocator(), candidateDetails.email);
        await fillInput(this.getContactFieldLocator(), candidateDetails.contactNumber);
        await fillInput(this.getKeywordsInputLocator(), candidateDetails.keywords.join(','));
        await fillInput(this.getdateOfApplicationLocator(), getCurrentDateInYYYYDDMM());
        await fillInput(this.getNotesInputLocator(), candidateDetails.notes);
        if (candidateDetails.dataConsent) {
            await clickElementIsVisible(this.getConsentButtonLocator());
        }
        await clickElementIsVisible(this.getSaveBtnLocator());

        return {
            candidate: `${candidateDetails.firstName} ${candidateDetails.middleName} ${candidateDetails.lastName}`,
            vacancy: vacancySelected,
            date: getCurrentDateInYYYYDDMM(),
        };
    }

    /**
     * This function checks if the records table is visible on the page
     */
    async getAllRecords() {
        await checkElementIsVisible(this.getAllRecordsLocator());
    }

    /**
     * This function retrieves the page header text after waiting for the page to load
     * @returns The header text of the page
     */
    async getPageHeader(): Promise<string> {
        const headerLocator = this.getPageHeadingLocator();
        await headerLocator.waitFor({ timeout: 60000 });
        return await getText(headerLocator);
    }

     /**
     * This function selects a specific or random vacancy option from the dropdown
     * @param vacancy - The specific vacancy name to select
     * @returns The selected vacancy option
     */
     async selectVacancy(vacancy?: string): Promise<string> {
        // Open the dropdown
        await clickElementIsVisible(this.getjobTitleDropdownLocator());
        // Locate the dropdown options
        const vacancyList = this.getVacancyListLocator();
        const vacancyListOptions = vacancyList.locator('.oxd-select-option span');
        let selectedValue: string;

        if (vacancy) {
            // Try to find the specific option
            const specificOption = vacancyListOptions.filter({ hasText: vacancy });
            if (await specificOption.count() === 0) {
                throw new Error(`Vacancy "${vacancy}" not found in the dropdown.`);
            }
            selectedValue = await getText(specificOption.first());
            await specificOption.first().click();
        } else {
            // Select a random option if no specific vacancy is provided
            const randomOption = vacancyListOptions.nth(getRandomIndex(await vacancyListOptions.count()));
            selectedValue = await getText(randomOption);
            await randomOption.click();
        }
        console.log(`Final selected vacancy: ${selectedValue}`);
        return selectedValue;
    }
}
