class ChangeOrdersPage {
  constructor(page) {
    this.page = page;
    // Update this selector after inspecting the actual button on the page
    this.changeOrdersButton = page.locator('button').first();
  }

  async goto() {
    await this.page.goto('https://app-cfdev.contractorforeman.net/manage-change-orders');
  }

  async clickChangeOrdersButton() {
    await this.changeOrdersButton.click();
  }
}

module.exports = { ChangeOrdersPage };
