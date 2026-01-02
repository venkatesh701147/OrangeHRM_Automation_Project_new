import { Page, Locator, expect } from "@playwright/test";

export function log(message: string): void {
    console.log(`[LOG] ${message}`);
}

export async function navigateToUrl(page: Page, url: string) {
    try {
        await page.goto(url);
    } catch (error) {
        throw new Error(`Failed to navigate to : ${error.message}`);
    }
}

export async function verifyElementVisible(locator: Locator, errorMessage: string) {
    try {
        await expect(locator).toBeVisible({ timeout: 5000 });
    } catch (error) {
        console.error(`Visibility check failed for ${locator.textContent()}: ${error}`);
        throw new Error(`${errorMessage}: ${error.message}`);
    }
}

export async function clickElement(locator: Locator) {
    log(`Clicking element: ${locator}`);
    await locator.click({'force':true});
}

export async function getText(locator: Locator): Promise<string> {
    let text = await locator.textContent();
    if(text===''||text===undefined){
      text = await locator.innerText();
      console.log(`Retrieved text: ${text}`);
    }
    return text || '';
}


export function verifyEqual(expected: any, actual: any) {
    log(`Expected ${expected}  & actual is ${actual}`);
    expect(actual).toEqual(expected);
}

export async function clickElementIsVisible(locator:Locator){

  if(locator.isVisible()){
    locator.hover();
    locator.click({force:true});
    console.log('Element is visiable and enabled');
  }else{
    console.log('Element is not visiable and enabled');
  }
}

/**
 * @param function verifies that locator is visible and interactable or 
 * This function performs click action on passed web element
 */

export async function checkElementIsVisible(locator:Locator):Promise<boolean>{
  let flag=locator.isVisible();
  if(!flag){
    await locator.hover();
    await locator.scrollIntoViewIfNeeded({timeout:5000}).then
    await locator.waitFor();
    flag =locator.isVisible();
    console.log(locator.innerText()+' Element is visiable and enabled');
    return flag;
  }else{
    console.log(locator.innerText()+' Element is visiable and enabled');
    return flag;
  }
}
  
/**
 * @param locator of the web element to be passed as an argument
 * @param data to be entered in the input
 */
export async function fillInput(locator: Locator, data: string) {
    log(`Entering data: ${data}`);
    await locator.fill(data);  
  }

export function getRandomIndex(maxRange : number){
    return  Math.floor(Math.random() * maxRange);
}


  export function getCurrentDateInYYYYDDMM(): string {
    const date = new Date();
    const year = date.getFullYear();
    const day = String(date.getDate()).padStart(2, '0'); 
    const month = String(date.getMonth() + 1).padStart(2, '0'); 
  
    return `${year}-${day}-${month}`; 
  }
  

  /**
 * @description Returns a future date by adding a given number of days to the current date.
 * @param days The number of days to add to the current date.
 * @returns A future date in the format YYYY-DD-MM.
 */
  export function getFutureDateInYYYYDDMM(days: number): string {
    if (days < 0) {
      throw new Error('Days must be a positive number.');
    }
  
    const date = new Date();
    date.setDate(date.getDate() + days); 
  
    const year = date.getFullYear();
    const day = String(date.getDate()).padStart(2, '0'); 
    const month = String(date.getMonth() + 1).padStart(2, '0'); 
  
    return `${year}-${month}-${day}`; 
  }

  export async function compareArray(array1: any[], array2: any[]): Promise<boolean> {
    if (array1.length === array2.length) {
      for (let i = 0; i < array1.length; i++) {
        if (array1[i] === array2[i]) {
          expect(array1[i]).toEqual(array2[i]);
          console.log(`Array1: ${array1[i]} is equal to Array2: ${array2[i]}`);
        }else {
          console.log(`Array1: ${array1[i]} is not equal to Array2: ${array2[i]}`);
          return false;
        }
      }
    }else {console.log('Arrays length is not equal')
      return false;}
    return true;
  };
