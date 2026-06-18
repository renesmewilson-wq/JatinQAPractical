class ChangeOrdersPage {
  constructor(page) {
    this.page = page;
    // Plus button - bg-primary-900 rounded-l
    this.addButton = page.locator('div.bg-primary-900.rounded-l').first();
    // "Change Order" option in dropdown
    this.changeOrderOption = page.locator('a.ant-typography:has-text("Change Order")').first();
  }

  async goto() {
    await this.page.goto('https://app-cfdev.contractorforeman.net/manage-change-orders');
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
  }

  async clickAddButton() {
    await this.addButton.waitFor({ state: 'visible' });
    await this.addButton.click({ force: true });
    await this.page.waitForTimeout(1000);
  }

  async clickChangeOrderOption() {
    await this.changeOrderOption.waitFor({ state: 'visible' });
    await this.changeOrderOption.click({ force: true });
    await this.page.waitForTimeout(1000);
  }
}

module.exports = { ChangeOrdersPage };
