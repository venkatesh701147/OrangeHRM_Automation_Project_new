import { Page } from "@playwright/test";
import BasePage from "../../utils/BasePage";
import { checkElementIsVisible, clickElementIsVisible } from "utils/errorHandling/genericActions";



export default class VacanciesPage extends BasePage {
    constructor(public page: Page) {
        super(page);
    }

  /**
   * Page Locators defined here
   */

 getVacancyPageLocator  = () => this.page.locator("a[class='oxd-topbar-body-nav-tab-item']").getByText('Vacancies');
 getVacancyTableFilterHeaderLocator  = () => this.page.locator("div[class='oxd-table-filter-header']").getByText('Vacancies');
 getVacancyTableLocator = () => this.page.locator('div[role="table"]').getByText('Vacancy')


  async navigateToVacancies () {
    await clickElementIsVisible(this.getVacancyPageLocator());
 }

  async verifyVacancyPageComponents () {
    await checkElementIsVisible(this.getVacancyTableFilterHeaderLocator());
    await checkElementIsVisible(this.getVacancyTableLocator());
  }
}