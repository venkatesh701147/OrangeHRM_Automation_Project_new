import { test,  expect } from "@playwright/test";

test('Verify sample test on Demo QA TextBox Form feeding ', async ({ page }) => {
    await page.goto('https://demoqa.com/');
    const title = await page.title();
    expect(title).toContain('DEMOQA');
    await page.getByRole('heading',{name:'Elements'}).click()
    await page.locator('ul li span').getByText('Text Box').click();
    await page.locator('input#userName').fill('Test Automation'+Math.floor(Math.random()*1000));
    await page.locator('input#userEmail').fill('testautomation'+Math.floor(Math.random()*1000)+'@test.com');
    await page.locator('textarea#currentAddress').fill('Test Automation Address, India, 123456');
    await page.locator('textarea#permanentAddress').fill('Test Automation Address, India, for permanent, 123456');
    await page.locator('button#submit').click();
    expect(await page.locator('p#name').textContent()).toContain('Test Automation');
})

test ('sample test for Fie Download document', async ({page})=>{

    await page.goto('https://demoqa.com/');
    const title = await page.title();
    expect(title).toContain('DEMOQA');
    await page.getByRole('heading',{name:'Elements'}).click()
    await page.locator('ul li span').getByText('Upload and Download').click();
    await page.locator('a#downloadButton').click({timeout:5000});
    const fileName = await page.locator('a#downloadButton').getAttribute('download');
    expect(fileName).toContain('sampleFile.jpeg');

})
test ('sample test for Fie Upload document', async ({page})=>{

    await page.goto('https://demoqa.com/');
    const title = await page.title();
    expect(title).toContain('DEMOQA');
    await page.getByRole('heading',{name:'Elements'}).click()
    await page.locator('ul li span').getByText('Upload and Download').click();
    await page.locator("input[type='file']").click();
    await page.locator("input[type='file']").setInputFiles("C://Users//Venkatesh.Valandas//Downloads//image.png");
    //await page.locator('a#uploadedFilePath').textContent();
    expect(await page.locator('p#uploadedFilePath').textContent()).toContain('C:\\fakepath\\image.png');

})


