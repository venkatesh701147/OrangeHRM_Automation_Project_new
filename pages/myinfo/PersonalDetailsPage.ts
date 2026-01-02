import { Page } from "@playwright/test";
import BasePage from "../../utils/BasePage";
import { clickElementIsVisible, fillInput} from "utils/errorHandling/genericActions";
import PersonalDetails from "testDataInterfaces/PersonalDetails";


export default class PersonalDetailsPage extends BasePage {
    constructor(public page: Page) {
        super(page);
    }

    static readonly Nationality = "India"
    static readonly MaritalStatus = ["Single","Married"]

    /**
     * Page Locators
     * Define locators for elements on the Personal Details page.
     */
    getMainMenuLocator = () => this.page.locator("ul[class='oxd-main-menu']");
    getLicenseExpiryDateLocator = () => this.page.getByPlaceholder("yyyy-dd-mm").first();
    getParentGenderLocator = () => this.page.locator('.--gender-grouped-field label')
    getInputFieldsLocator = () => this.page.locator("input[class='oxd-input--active']");
    getDateOfBirthLocator = () => this.page.getByPlaceholder("yyyy-dd-mm").last();

    /**
     * Selects a menu item from the main menu by its name.
     * @param item - The name of the menu item to select.
     */
    async selectItemFromMainMenu(item: string) {
        const menuItems = this.getMainMenuLocator().locator(
            "span[class='oxd-text oxd-text--span oxd-main-menu-item--name']"
        );
        await menuItems.first().waitFor({ state: 'visible' });
        const totalMenuItems = await menuItems.count();
        console.log(`Total menu items found: ${totalMenuItems}`);

        for (let menuIndex = 0; menuIndex < totalMenuItems; menuIndex++) {
            const eachMenuItem = menuItems.nth(menuIndex);
            const menuItemText = (await eachMenuItem.textContent())?.trim();
            console.log(`Menu item ${menuIndex}: ${menuItemText}`);
            if (menuItemText === item) {
                console.log(`Clicking on menu item: ${menuItemText}`);
                await clickElementIsVisible(eachMenuItem);
                return;
            }
        }
        throw new Error(`Menu item "${item}" not found in the main menu.`);
    }

    /**
     * Fetches the value entered in the first name input field.
     */
    async getFirstNameInputValue() {
        return await this.page.locator("input[name='firstName']").inputValue();
    }

    /**
     * Fetches the value entered in the middle name input field.
     * @returns {Promise<string>} - The value of the middle name field.
     */
    async getMiddleNameInputValue() {
        return await this.page.locator("input[name='middleName']").inputValue();
    }

    /**
     * Fetches the value entered in the last name input field.
     * @returns {Promise<string>} - The value of the last name field.
     */
    async getLastNameInputValue() {
        return await this.page.locator("input[name='lastName']").inputValue();
    }

    /**
     * Fill Employee ID and Other ID fields by calling fillDynamicFields.
     * @param personalDetails - Object containing Employee ID and Other ID.
     */
    async fillEmployeedIdAndOtherId(personalDetails: PersonalDetails) {
        await fillInput(this.getInputLocatorUsingLabel('Employee Id'),personalDetails.employeeID);
        await fillInput(this.getInputLocatorUsingLabel('Other Id'),personalDetails.otherID);
       
    }

    /**
     * Fill Driver's License Number by calling fillDriverLicenseNumber.
     * @param personalDetails - object containing Driver's License Number.
     */

    async fillDriverLicenseNumber(personalDetails: PersonalDetails){
        await fillInput(this.getInputLocatorUsingLabel("Driver's License Number"),personalDetails.licenseNumber);
    };

    /**
     * Fill License Expiry Date by calling fillLicenseExpiryDate.
     */

    async fillLicenseExpiryDate(personalDetails: PersonalDetails){
        await fillInput(this.getLicenseExpiryDateLocator(), personalDetails.licenseExpiryDate);
    };

    /**
     * Fill DateOfBirth by calling fillDateOfBirth
     */

    async fillDateOfBirth(personalDetails: PersonalDetails){
        await fillInput(this.getDateOfBirthLocator(),personalDetails.dateOfBirth);      
    };

    };

    
