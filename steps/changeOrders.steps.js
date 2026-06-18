const { Given, When, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ChangeOrdersPage } = require('../pages/ChangeOrdersPage');

setDefaultTimeout(60 * 1000);

let browser;
let page;
let changeOrdersPage;

After(async () => {
  if (browser) {
    await browser.close();
    browser = null;
  }
});

Given('user logs in with valid credentials', async () => {
  browser = await chromium.launch({ headless: false, slowMo: 1000 });
  const context = await browser.newContext();
  page = await context.newPage();

  const loginPage = new LoginPage(page);
  changeOrdersPage = new ChangeOrdersPage(page);

  await loginPage.goto();
  await loginPage.fillCredentials('dhruvit.vaghasiya', 'Dbv@12345678');
  await loginPage.clickLogin();
});

When('user navigates to manage change orders page', async () => {
  await changeOrdersPage.goto();
});

When('user clicks the add button', async () => {
  await changeOrdersPage.clickAddButton();
});

When('user clicks the Change Order option', async () => {
  await changeOrdersPage.clickChangeOrderOption();
});

When('user selects a project', async () => {
  await changeOrdersPage.selectProject();
});

When('user enters subject', async () => {
  await changeOrdersPage.enterSubject();
});

When('user clicks the Create Change Order button', async () => {
  await changeOrdersPage.clickCreateButton();
});

When('user waits for grid to load and clicks the first record', async () => {
  await changeOrdersPage.waitAndClickFirstRecord();
});

When('user clicks on Notes tab', async () => {
  await changeOrdersPage.clickNotesTab();
});

When('user clicks the add Note button', async () => {
  await changeOrdersPage.clickAddNoteButton();
});

When('user enters note title and description', async () => {
  await changeOrdersPage.enterNoteTitleAndDescription();
});

When('user clicks the Save button', async () => {
  await changeOrdersPage.clickSaveButton();
});
