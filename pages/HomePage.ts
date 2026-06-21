import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly slider: Locator;
  readonly categoryTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.slider = page.locator('#slider-carousel');
    this.categoryTitle = page.locator('.left-sidebar h2', { hasText: 'Category' });
  }

  async visit() {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyOnHomePage() {
    await expect(this.slider).toBeVisible();
    await expect(this.categoryTitle).toBeVisible();
  }
}
