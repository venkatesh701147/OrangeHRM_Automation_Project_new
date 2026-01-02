import { Browser, BrowserContext, chromium, firefox, webkit, Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import RecruitmentPage from "pages/recruitment/RecruitmentPage"
import AddCandidatePage from "pages/recruitment/AddCandidatePage";
import VacanciesPage from "pages/recruitment/VacanciesPage";
import { config } from "./constants";
import { BuzzPage } from "pages/BuzzPage";
import { AdminPage } from "pages/AdminPage";
import { MaintenancePage } from "pages/MaintenancePage";
import LeavePage from "pages/LeavePage";
import PersonalDetailsPage from "pages/myinfo/PersonalDetailsPage";
import { PerformancePage } from "pages/PerformancePage";
import { DirectoryPage } from "pages/DirectoryPage";


export class TestBase {
  protected browser: Browser;
  protected page: Page;
  protected context: BrowserContext;

  /**
   * Initializes the browser, context, and page based on the provided browser name.
   * @param browserName - Name of the browser to launch. Defaults to "chromium".
   */
  async init(browserName: string="chromium") {
    switch (browserName.toLowerCase()) {
      case "chrome":
        this.browser = await chromium.launch({ headless: false, channel: "chrome" });
        break;     
      case "firefox":
        this.browser = await firefox.launch({ headless: false });
        break;
      case "webkit":
        this.browser = await webkit.launch({ headless: false });
        break;
      case "chromium":
        this.browser = await chromium.launch({ headless: false });
        break;
      default:
        throw new Error(`Browser: ${browserName} not supported.`);
    }

    console.log(`Browser launched: ${browserName}`);
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  /**
   * Navigates to the provided URL and verifies it matches the expected base URL.
   * @param url - The URL to navigate to.
   * @returns The current page.
   */
  async launchUrl(url?: string | null): Promise<Page> {
    if (!url) throw new Error("URL is not provided.");
    if (url === config.baseUrl) {
      await this.page.setViewportSize({ width: 1360, height: 768 });
      await this.page.goto(url);
      console.log(`Navigated to URL: ${url}`);
      console.log(`Actual Page Title: ${await this.page.title()}, Expected Title: ${config.pageTitle}`);
    } else {
      throw new Error("Application: Page not found (404)");
    }
    return this.page;
  }

  /**
   * Creates instances of page objects and returns them.
   * @param page - The Playwright page instance.
   * @param constructors - Constructors for the page objects.
   * @returns An object containing the page object instances.
   */
  createInstances(page: Page, ...constructors: { new (page: Page): any }[]) {
    const instances: {
      loginPage?: LoginPage;
      dashboardPage?: DashboardPage;
      recruitmentPage? : RecruitmentPage;
      maintenancePage?:MaintenancePage;
      addCandidatePage? : AddCandidatePage;
      vacanciesPage? : VacanciesPage;
      buzzPage?:BuzzPage;
      adminPage?:AdminPage;
      leavePage?: LeavePage;
      personalDetailsPage? : PersonalDetailsPage;
      performancePage? : PerformancePage;
      directoryPage? : DirectoryPage;


     
    } = {};
    constructors.forEach((Constructor) => {
      const className = Constructor.name;
      const propertyName = className.charAt(0).toLowerCase() + className.slice(1);
      instances[propertyName] = new Constructor(page);
    });
    return instances as { 
      loginPage: LoginPage; dashboardPage: DashboardPage;  
      recruitmentPage : RecruitmentPage;
      maintenancePage:MaintenancePage;
      addCandidatePage : AddCandidatePage;
      vacanciesPage : VacanciesPage;
      buzzPage : BuzzPage;
      adminPage : AdminPage;
      leavePage: LeavePage;
      performancePage : PerformancePage;
      personalDetailsPage : PersonalDetailsPage;
      directoryPage : DirectoryPage;

      };
  }

  /**
   * Returns the initialized page instance.
   * @returns The current Playwright page instance.
   */
  getPage(): Page {
    if (!this.page) throw new Error("Page is not initialized. Call `init()` first.");
    return this.page;
  }

  /**
   * Initializes the test by creating instances of the provided page object constructors.
   * @param constructors - Constructors for the page objects.
   * @returns An object containing the page object instances.
   */
  async initializeTest(...constructors: { new (page: Page): any }[]) {
    return this.createInstances(this.getPage(), ...constructors);
  }

  /**
   * Closes the browser and cleans up resources.
   */
  async close() {
    if (this.browser) {
      await this.browser.close();
      console.log("Browser closed successfully.");
    }
  }
}
