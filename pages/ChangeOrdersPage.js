class ChangeOrdersPage {
  constructor(page) {
    this.page = page;
    // Plus button
    this.addButton = page.locator('div.bg-primary-900.rounded-l').first();
    // Change Order option in dropdown
    this.changeOrderOption = page.locator('a.ant-typography:has-text("Change Order")').first();
    // Project select button
    this.projectButton = page.locator('button[name="project_id"]').first();
    // Project option "testing"
    this.projectOption = page.locator('div.text-13:has-text("testing")').first();
    // Subject input
    this.subjectInput = page.locator('input[name="subject"]').first();
    // Create Change Order button
    this.createButton = page.locator('button:has-text("Create Change Order")').first();
  }

  async goto() {
    try {
      await this.page.goto('https://app-cfdev.contractorforeman.net/manage-change-orders', {
        waitUntil: 'domcontentloaded',
        timeout: 30000
      });
    } catch (e) {
      // ERR_ABORTED may happen due to redirect - wait and retry
      await this.page.waitForTimeout(3000);
      await this.page.goto('https://app-cfdev.contractorforeman.net/manage-change-orders', {
        waitUntil: 'domcontentloaded',
        timeout: 30000
      });
    }
    await this.page.waitForTimeout(3000);
  }

  async clickAddButton() {
    await this.addButton.waitFor({ state: 'visible' });
    await this.addButton.click({ force: true });
    await this.page.waitForTimeout(1000);
  }

  async clickChangeOrderOption() {
    await this.changeOrderOption.waitFor({ state: 'visible' });
    await this.changeOrderOption.click({ force: true });
    await this.page.waitForTimeout(1500);
  }

  async selectProject() {
    await this.projectButton.waitFor({ state: 'visible' });
    await this.projectButton.click({ force: true });
    await this.page.waitForTimeout(1000);
    await this.projectOption.waitFor({ state: 'visible' });
    await this.projectOption.click({ force: true });
    await this.page.waitForTimeout(1000);
  }

  async enterSubject() {
    await this.subjectInput.waitFor({ state: 'visible' });
    await this.subjectInput.click({ force: true });
    await this.subjectInput.type('Test Change Order Subject', { delay: 100 });
    await this.page.waitForTimeout(500);
  }

  async clickCreateButton() {
    await this.createButton.waitFor({ state: 'visible' });
    await this.createButton.click({ force: true });
    await this.page.waitForTimeout(2000);
  }

  async waitAndClickFirstRecord() {
    // Wait for page to fully settle after login + navigation
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(5000);

    // Wait for ag-grid rows to appear - wait up to 30 seconds
    await this.page.waitForSelector('.ag-row', { state: 'visible', timeout: 30000 });
    await this.page.waitForTimeout(2000);

    // Scroll down
    await this.page.evaluate(() => window.scrollBy(0, 300));
    await this.page.waitForTimeout(1000);

    // Click first row
    const firstRow = this.page.locator('.ag-row[row-index="0"]').first();
    await firstRow.scrollIntoViewIfNeeded();
    await firstRow.click({ force: true });
    await this.page.waitForTimeout(2000);
  }

  async clickNotesTab() {
    const notesTab = this.page.locator('span.ant-typography:has-text("Notes")').first();
    await notesTab.waitFor({ state: 'visible', timeout: 15000 });
    await notesTab.click({ force: true });
    await this.page.waitForTimeout(1500);
  }

  async clickAddNoteButton() {
    const addNoteBtn = this.page.locator('button.note-btn').first();
    await addNoteBtn.waitFor({ state: 'visible', timeout: 15000 });
    await addNoteBtn.click({ force: true });
    await this.page.waitForTimeout(1500);
  }

  async enterNoteTitleAndDescription() {
    const titleInput = this.page.locator('input[name="title"]').first();
    await titleInput.waitFor({ state: 'visible', timeout: 15000 });
    await titleInput.click({ force: true });
    await titleInput.type('Test Note Title', { delay: 100 });

    await this.page.waitForTimeout(500);

    const descInput = this.page.locator('textarea[name="description"]').first();
    await descInput.waitFor({ state: 'visible', timeout: 15000 });
    await descInput.click({ force: true });
    await descInput.type('Test Note Description', { delay: 100 });
    await this.page.waitForTimeout(500);
  }

  async clickSaveButton() {
    const saveBtn = this.page.locator('button:has-text("Save")').first();
    await saveBtn.waitFor({ state: 'visible', timeout: 15000 });
    await saveBtn.click({ force: true });
    await this.page.waitForTimeout(2000);
  }
}

module.exports = { ChangeOrdersPage };
