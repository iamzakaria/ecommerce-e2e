import { Page, Locator } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly homeLink: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;
  readonly signupLoginLink: Locator;
  readonly contactUsLink: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;
  readonly loggedInAsText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homeLink = page.locator('header a[href="/"]');
    this.productsLink = page.locator('header a[href="/products"]');
    this.cartLink = page.locator('header a[href="/view_cart"]');
    this.signupLoginLink = page.locator('header a[href="/login"]');
    this.contactUsLink = page.locator('header a[href="/contact_us"]');
    this.logoutLink = page.locator('header a[href="/logout"]');
    this.deleteAccountLink = page.locator('header a[href="/delete_account"]');
    this.loggedInAsText = page.locator('header').getByText(/Logged in as/);
  }

  async navigateToHome() {
    await this.homeLink.click();
  }

  async navigateToProducts() {
    await this.productsLink.click();
  }

  async navigateToCart() {
    await this.cartLink.click();
  }

  async navigateToLogin() {
    await this.signupLoginLink.click();
  }

  async navigateToContactUs() {
    await this.contactUsLink.click();
  }

  async logout() {
    await this.logoutLink.click();
  }

  async deleteAccount() {
    await this.deleteAccountLink.click();
  }
}
