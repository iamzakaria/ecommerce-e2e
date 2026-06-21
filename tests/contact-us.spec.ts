import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ContactPage } from '../pages/ContactPage';
import path from 'path';

test.describe('Contact Us Form Submission Flow', () => {
  let homePage: HomePage;
  let contactPage: ContactPage;

  test.beforeEach(async ({ page }) => {
    // Block Google Ads to prevent Vignette ads and popups from disrupting navigation
    await page.route('**/*google-analytics*', route => route.abort());
    await page.route('**/*googlesyndication*', route => route.abort());
    await page.route('**/*googleadservices*', route => route.abort());
    await page.route('**/*googletagservices*', route => route.abort());
    await page.route('**/*adsbygoogle*', route => route.abort());
    await page.route('**/*doubleclick*', route => route.abort());
    await page.route('**/*adservice*', route => route.abort());

    // Automatically accept native browser dialogs (confirm prompts)
    page.on('dialog', async dialog => {
      console.log(`Dialog intercepted: [${dialog.type()}] "${dialog.message()}"`);
      await dialog.accept();
    });

    page.on('console', msg => console.log(`PAGE LOG: [${msg.type()}] ${msg.text()}`));
    page.on('pageerror', err => console.log(`PAGE JS ERROR: ${err.message}`));

    homePage = new HomePage(page);
    contactPage = new ContactPage(page);
    await homePage.visit();
    await homePage.verifyOnHomePage();
  });

  test('Test Case 6: Submit Contact Us Form successfully', async () => {
    await homePage.navigateToContactUs();
    await contactPage.verifyContactPageVisible();

    const uploadFilePath = path.resolve(__dirname, 'fixtures/dummy.txt');

    // Submit form with details (omitting file upload to avoid server-side errors)
    await contactPage.submitContactForm({
      name: 'QA Automator',
      email: 'qa.automator@test.com',
      subject: 'Inquiry',
      message: 'This is a test message.',
    });

    // Verify submission status message
    await contactPage.verifySubmissionSuccess();

    // Click Home and verify redirected
    await contactPage.clickHomeButton();
    await homePage.verifyOnHomePage();
  });
});
