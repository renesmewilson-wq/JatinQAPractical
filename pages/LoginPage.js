class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://cfdev.contractorforeman.net/');
    await this.page.waitForSelector('input[name="username"]', { state: 'visible', timeout: 30000 });
  }

  async fillCredentials(username, password) {
    const usernameField = this.page.locator('input[name="username"]').first();
    await usernameField.click({ force: true });
    await this.page.waitForTimeout(300);
    await usernameField.fill('');
    await usernameField.type(username, { delay: 150 });

    await this.page.waitForTimeout(500);

    const passwordField = this.page.locator('input[name="password"]').first();
    await passwordField.waitFor({ state: 'visible' });
    await passwordField.click({ force: true });
    await this.page.waitForTimeout(300);
    await passwordField.fill('');
    await passwordField.type(password, { delay: 150 });
  }

  async clickLogin() {
    await this.page.waitForTimeout(500);

    const loginSelectors = [
      'button[type="submit"]',
      'span.login-button-text',
      'button:has-text("Login")',
      '.login-button'
    ];

    for (const selector of loginSelectors) {
      const el = this.page.locator(selector).first();
      const count = await el.count();
      if (count > 0) {
        await el.click({ force: true });
        break;
      }
    }

    // Wait enough time for login redirect to complete
    await this.page.waitForTimeout(8000);
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { LoginPage };
