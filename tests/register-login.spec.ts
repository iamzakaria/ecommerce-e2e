import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

test.describe('User Authentication & Registration Flow', () => {
  let homePage: HomePage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    // Block Google Ads to prevent Vignette ads and popups from disrupting navigation
    await page.route('**/*google-analytics*', route => route.abort());
    await page.route('**/*googlesyndication*', route => route.abort());
    await page.route('**/*googleadservices*', route => route.abort());
    await page.route('**/*googletagservices*', route => route.abort());
    await page.route('**/*adsbygoogle*', route => route.abort());
    await page.route('**/*doubleclick*', route => route.abort());
    await page.route('**/*adservice*', route => route.abort());

    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    await homePage.visit();
    await homePage.verifyOnHomePage();
  });

  test('Test Case 1: Register User and Delete Account', async () => {
    const timestamp = Date.now();
    const userName = `TestUser_${timestamp}`;
    const userEmail = `user_${timestamp}@example.com`;

    // Go to Login/Signup page
    await homePage.navigateToLogin();
    await loginPage.verifyLoginPageVisible();

    // Fill initial signup
    await loginPage.signupInitial(userName, userEmail);

    // Complete account details
    await loginPage.fillAccountDetails({
      gender: 'Mr',
      password: 'SecurePassword123',
      day: '15',
      month: 'May',
      year: '1995',
      newsletter: true,
      optin: true,
      firstName: 'John',
      lastName: 'Doe',
      company: 'Test Company',
      address1: '123 Test Street',
      address2: 'Apt 4B',
      country: 'United States',
      state: 'California',
      city: 'Los Angeles',
      zipcode: '90001',
      mobileNumber: '1234567890',
    });

    // Verify account creation
    await loginPage.verifyAccountCreated();

    // Verify logged in
    await expect(loginPage.loggedInAsText).toContainText(userName, { timeout: 15000 });

    // Clean up: delete account
    await loginPage.deleteAccount();
    await loginPage.verifyAccountDeleted();
  });

  test('Test Case 2: Login User with correct email and password, then Logout & Delete', async () => {
    const timestamp = Date.now();
    const userName = `LoginUser_${timestamp}`;
    const userEmail = `login_${timestamp}@example.com`;
    const password = 'Password789';

    // 1. Create a user first
    await homePage.navigateToLogin();
    await loginPage.signupInitial(userName, userEmail);
    await loginPage.fillAccountDetails({
      gender: 'Mrs',
      password: password,
      day: '20',
      month: 'August',
      year: '1990',
      firstName: 'Jane',
      lastName: 'Smith',
      address1: '456 Avenue',
      country: 'Canada',
      state: 'Ontario',
      city: 'Toronto',
      zipcode: 'M5V 2T6',
      mobileNumber: '0987654321',
    });
    await loginPage.verifyAccountCreated();

    // Log out
    await loginPage.logout();
    await expect(loginPage.signupLoginLink).toBeVisible();

    // 2. Log in with the newly created credentials
    await loginPage.navigateToLogin();
    await loginPage.login(userEmail, password);

    // Verify successful login
    await expect(loginPage.loggedInAsText).toContainText(userName, { timeout: 15000 });

    // 3. Clean up: Delete account
    await loginPage.deleteAccount();
    await loginPage.verifyAccountDeleted();
  });

  test('Test Case 3: Login User with incorrect email and password', async () => {
    await homePage.navigateToLogin();
    await loginPage.verifyLoginPageVisible();

    // Log in with wrong credentials
    await loginPage.login('nonexistent_user_xyz@invalid.com', 'wrongpassword');

    // Verify error message
    await expect(loginPage.loginErrorMessage).toBeVisible();
    await expect(loginPage.loginErrorMessage).toContainText(/incorrect/i);
  });
});
