import { Locator, Page } from "@playwright/test";
import BuzzPageDetails from "../testDataInterfaces/BuzzPageDetails";
import BasePage from "utils/BasePage";
import { clickElementIsVisible, fillInput } from "utils/errorHandling/genericActions";


export class BuzzPage extends BasePage{
   

    constructor(public page:Page){
        super(page);
    }
    
    readonly recentPost:' Most Recent Posts ';
    readonly likedPost:' Most Liked Posts ';
    readonly commentPost: ' Most Commented Posts ';
        
    getBuzzHeaderLocator = ():Locator=> this.page.getByRole('heading', { name: 'Buzz' });
    getBuzznewsFeed = ():Locator=> this.page.getByText('Buzz Newsfeed');
    enterPostTitle = ():Locator=> this.page.locator("div[class='oxd-buzz-post oxd-buzz-post--active'] textarea.oxd-buzz-post-input");
    postButtonLocator = ():Locator=> this.page.locator("div.oxd-buzz-post-slot button[type='submit']");
    recentPostLocator = ():Locator=> this.page.getByRole('button', { name: ' Most Recent Posts '});
    likedPostLocator= ():Locator=> this.page.getByRole('button', { name: ' Most Liked Posts '});
    commentPostLocator = ():Locator=> this.page.getByRole('button', { name:' Most Commented Posts '}) ;

    checkPostTitleLocator = ():Locator=> this.page.getByText('New Postion');
    getUploadFilLocator =():Locator=>this.page.locator("span[class='oxd-glass-button-icon oxd-glass-button-icon--cameraglass']");
    setuploadLocator = ():Locator=>this.page.locator('div.orangehrm-photo-upload-area');
    shareSubmitLocator =():Locator=>this.page.getByRole('button',{name:'Share'});

    async createUserPost(buzzPageDetails:BuzzPageDetails):Promise<boolean>{
        const data:string = buzzPageDetails.postTitle;
        console.log("post title is "+data)
        await fillInput( this.enterPostTitle(),data);
        await clickElementIsVisible(this.postButtonLocator());
        console.log("Post is Create by User");
        const flag = await this.getBuzzHeaderLocator().isVisible();
        return flag;
    }
}