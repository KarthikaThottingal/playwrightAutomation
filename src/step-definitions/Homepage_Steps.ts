import { Given, When, Then } from '@cucumber/cucumber';
import {Browser, chromium, Page} from 'playwright';
import {pageFixture} from '../hooks/browserContextFixtures';
import { test, expect} from '@playwright/test';
import {faker} from "@faker-js/faker"

const url = 'http://www.webdriveruniversity.com/';


Given('User is in the WeddriverUniversity.com homepage', async () =>{
  await pageFixture.page.goto(url);
  console.log("Browser Launched Successfully \n\n");
});

When('User navigate to the Contact Us page', async function () {
  // Write code here that turns the phrase above into concrete actions
  await pageFixture.page.waitForLoadState('networkidle');

  // looking for new page befor click hapenning
  console.log("Before click");
  const [newPage] = await Promise.all([
    pageFixture.context.waitForEvent('page'),
    pageFixture.page.locator("#contact-us").click()
  ]);


console.log("After click");
pageFixture.page = newPage;
  await newPage.waitForLoadState();
  await newPage.bringToFront();
//await pageFixture.page.bringToFront();
  
});

When('User enter the First Name', async function (){
  await pageFixture.page.locator("input[name='first_name']").fill("Testing");
});

When('User enter the random First Name', async function (){
  const randomFirstName = faker.person.firstName();
  await pageFixture.page.locator("input[name='first_name']").fill(randomFirstName);
});

When('User enter the Last Name', async function () {
  await pageFixture.page.locator("input[name='last_name']").fill("testing");
});

When('User enter the random Last Name', async function () {
  const randomLastName = faker.person.lastName();
  await pageFixture.page.locator("input[name='last_name']").fill(randomLastName);
});

When('User enter the Email Address', async function () {
  await pageFixture.page.locator("input[name='email']").fill("ozler615@getMaxListeners.com");
});
When('User enter the random Email Address', async function () {
  const randomEmail = faker.internet.email();
  await pageFixture.page.locator("input[name='email']").fill(randomEmail);
});

When('User enter the Comments', async function () {
  await pageFixture.page.locator("textarea.feedback-input[placeholder='Comments']").fill("For the purpose of Testing");
});
When('User enter the random Comments', async function () {
  const randomComments = faker.string.alphanumeric(20);
  await pageFixture.page.locator("textarea.feedback-input[placeholder='Comments']").fill(randomComments);
});

Then('User click on Submit Button', async function () {
 await pageFixture.page.locator("input.contact_button[value = 'SUBMIT']").click();
});

Then('User click on Reset Button', async function () {
  await pageFixture.page.locator("input.contact_button[value = 'RESET']").click();
  
});

Then('User verify the text message: {string}', async (message: string) => {
  //h1[normalize-space()='Thank You for your Message!']
  const success_Uimessage =await pageFixture.page.locator("//h1").textContent();

  try {
    expect(success_Uimessage, "❌ Text Mismatch").toContain(message);
  } catch (error) {
    // ✅ Re-throw the error so Cucumber sees it
    console.log("In console log");
    throw new Error(`❌ Text Mismatch. Expected: "${message}", Actual: "${success_Uimessage}"`);
  }
});

Then('User click on Back to Homepage', async function () {
await pageFixture.page.locator("a.home-btn").click();
});


Then('User to verify if all the fields are cleared', async function () {
  // Write code here that turns the phrase above into concrete actions
  var inputValue= await pageFixture.page.locator("input[name='first_name']").inputValue();  await expect(inputValue).toBe("");
  inputValue= await pageFixture.page.locator("input[name='last_name']").inputValue();   await expect(inputValue).toBe("");
  inputValue= await pageFixture.page.locator("input[name='email']").inputValue(); await expect(inputValue).toBe("");
  inputValue= await pageFixture.page.locator("textarea.feedback-input[placeholder='Comments']").inputValue(); await expect(inputValue).toBe("");

});
