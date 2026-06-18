const { Given, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

setDefaultTimeout(60 * 1000);

let browser;
let page;
let loginPage;

Given('user logs in with valid credentials', async () => {
  browser = await chromium.launch({ headless: false, slowMo: 1000 });
  const context = await browser.newContext();
  page = await context.newPage();
  loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.fillCredentials('dhruvit.vaghasiya', 'Dbv@12345678');
  await loginPage.clickLogin();
});

Then('user navigates to manage change orders page', async () => {
  await page.goto('https://app-cfdev.contractorforeman.net/manage-change-orders');
  await page.waitForLoadState('networkidle');
  await browser.close();
});
