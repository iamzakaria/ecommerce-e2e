import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactPage extends BasePage {
  readonly getInTouchHeader: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageTextarea: Locator;
  readonly fileUploadInput: Locator;
  readonly submitButton: Locator;
  readonly successAlert: Locator;
  readonly homeButton: Locator;

  constructor(page: Page) {
    super(page);

    this.getInTouchHeader = page.locator('h2.title', { hasText: 'Get In Touch' });
    this.nameInput = page.locator('input[data-qa="name"]');
    this.emailInput = page.locator('input[data-qa="email"]');
    this.subjectInput = page.locator('input[data-qa="subject"]');
    this.messageTextarea = page.locator('textarea[data-qa="message"]');
    this.fileUploadInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('input[data-qa="submit-button"]');
    this.successAlert = page.locator('.status.alert.alert-success');
    this.homeButton = page.locator('a.btn.btn-success');
  }

  async verifyContactPageVisible() {
    await expect(this.getInTouchHeader).toBeVisible();
  }

  async submitContactForm(details: {
    name: string;
    email: string;
    subject: string;
    message: string;
    filePath?: string;
  }) {
    await this.nameInput.fill(details.name);
    await this.emailInput.fill(details.email);
    await this.subjectInput.fill(details.subject);
    await this.messageTextarea.fill(details.message);

    if (details.filePath) {
      await this.fileUploadInput.setInputFiles(details.filePath);
    }

    await this.submitButton.click();
  }

  async verifySubmissionSuccess() {
    await expect(this.successAlert).toBeVisible({ timeout: 15000 });
    await expect(this.successAlert).toContainText(/Success! Your details have been submitted successfully/i, { timeout: 15000 });
  }

  async clickHomeButton() {
    await this.homeButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}
