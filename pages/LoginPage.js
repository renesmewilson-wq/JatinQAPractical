class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://cfdev.contractorforeman.net/');
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(3000);
  }

  async fillCredentials(username, password) {
    // Try multiple selectors for username
    const usernameSelectors = [
      'input[name="username"]',
      'input[placeholder="Enter Your Username"]',
      'input[type="text"]',
      '.auth-input-input'
    ];

    let usernameField = null;
    for (const selector of usernameSelectors) {
      const el = this.page.locator(selector).first();
      const count = await el.count();
      if (count > 0) {
        usernameField = el;
        break;
      }
    }

    if (usernameField) {
      await usernameField.waitFor({ state: 'visible' });
      await usernameField.click({ force: true });
      await this.page.waitForTimeout(500);
      await usernameField.type(username, { delay: 100 });
    }

    await this.page.waitForTimeout(1000);

    // Try multiple selectors for password
    const passwordSelectors = [
      'input[name="password"]',
      'input[placeholder="Enter Your Password"]',
      'input[type="password"]'
    ];

    let passwordField = null;
    for (const selector of passwordSelectors) {
      const el = this.page.locator(selector).first();
      const count = await el.count();
      if (count > 0) {
        passwordField = el;
        break;
      }
    }

    if (passwordField) {
      await passwordField.waitFor({ state: 'visible' });
      await passwordField.click({ force: true });
      await this.page.waitForTimeout(500);
      await passwordField.type(password, { delay: 100 });
    }
  }

  async clickLogin() {
    await this.page.waitForTimeout(1000);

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

    await this.page.waitForLoadState('networkidle');
  }
}

module.exports = { LoginPage };
