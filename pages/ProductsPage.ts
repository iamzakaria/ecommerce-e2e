import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly allProductsHeader: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsHeader: Locator;
  readonly productItems: Locator;
  
  // Modal dialog elements
  readonly modalAddedMessage: Locator;
  readonly modalViewCartButton: Locator;
  readonly modalContinueButton: Locator;

  // Product Details elements
  readonly productName: Locator;
  readonly productCategory: Locator;
  readonly productPrice: Locator;
  readonly productAvailability: Locator;
  readonly productCondition: Locator;
  readonly productBrand: Locator;
  readonly quantityInput: Locator;
  readonly addToCartBtnOnDetails: Locator;

  constructor(page: Page) {
    super(page);

    this.allProductsHeader = page.locator('.features_items h2.text-center', { hasText: 'All Products' });
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsHeader = page.locator('.features_items h2.text-center', { hasText: 'Searched Products' });
    this.productItems = page.locator('.features_items .col-sm-4');

    // Add to cart popup modal
    this.modalAddedMessage = page.locator('.modal-content .modal-title', { hasText: 'Added!' });
    this.modalViewCartButton = page.locator('.modal-content a[href="/view_cart"]');
    this.modalContinueButton = page.locator('.modal-content button.close-checkout-modal');

    // Product detail page elements
    this.productName = page.locator('.product-information h2');
    this.productCategory = page.locator('.product-information p', { hasText: 'Category:' });
    this.productPrice = page.locator('.product-information span span');
    this.productAvailability = page.locator('.product-information p', { hasText: 'Availability:' });
    this.productCondition = page.locator('.product-information p', { hasText: 'Condition:' });
    this.productBrand = page.locator('.product-information p', { hasText: 'Brand:' });
    this.quantityInput = page.locator('#quantity');
    this.addToCartBtnOnDetails = page.locator('button.cart');
  }

  async verifyProductsPageVisible() {
    await expect(this.allProductsHeader).toBeVisible();
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await expect(this.searchedProductsHeader).toBeVisible();
  }

  async addProductToCartByIndex(index: number) {
    // Hover over the product block to reveal the hover add to cart button (or just click the regular one)
    const productCard = this.productItems.nth(index);
    await productCard.scrollIntoViewIfNeeded();
    
    // Automation Exercise has an overlay. We can target the add-to-cart button that is visible
    // In many browser states, clicking the first matching add-to-cart within the card works.
    const addToCartButton = productCard.locator('a.add-to-cart').first();
    await addToCartButton.click();
    
    // Wait for modal to pop up
    await expect(this.modalAddedMessage).toBeVisible();
  }

  async clickContinueShopping() {
    await this.modalContinueButton.click();
    await expect(this.modalAddedMessage).not.toBeVisible();
  }

  async clickViewCartFromModal() {
    await this.modalViewCartButton.click();
  }

  async viewProductDetailsByIndex(index: number) {
    const productCard = this.productItems.nth(index);
    const viewProductLink = productCard.locator('a[href^="/product_details/"]');
    await viewProductLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyProductDetailsVisible() {
    await expect(this.productName).toBeVisible();
    await expect(this.productCategory).toBeVisible();
    await expect(this.productPrice).toBeVisible();
    await expect(this.productAvailability).toBeVisible();
    await expect(this.productCondition).toBeVisible();
    await expect(this.productBrand).toBeVisible();
  }

  async addProductFromDetails(quantity: string) {
    await this.quantityInput.fill(quantity);
    await this.addToCartBtnOnDetails.click();
    await expect(this.modalAddedMessage).toBeVisible();
  }
}
