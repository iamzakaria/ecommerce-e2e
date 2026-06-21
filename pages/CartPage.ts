import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartBreadcrumb: Locator;
  readonly cartRows: Locator;
  readonly proceedToCheckoutButton: Locator;
  
  // Checkout Modal (when guest tries to checkout)
  readonly checkoutModal: Locator;
  readonly registerLoginModalLink: Locator;

  // Checkout Page
  readonly deliveryAddressList: Locator;
  readonly billingAddressList: Locator;
  readonly orderMessageTextarea: Locator;
  readonly placeOrderButton: Locator;

  // Payment Page
  readonly nameOnCardInput: Locator;
  readonly cardNumberInput: Locator;
  readonly cvvInput: Locator;
  readonly expiryMonthInput: Locator;
  readonly expiryYearInput: Locator;
  readonly payAndConfirmButton: Locator;

  // Order Placed Page
  readonly orderPlacedHeader: Locator;
  readonly continueButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.cartBreadcrumb = page.locator('.breadcrumb .active', { hasText: 'Shopping Cart' });
    this.cartRows = page.locator('tr[id^="product-"]');
    this.proceedToCheckoutButton = page.locator('a.check_out');

    // Register / Login modal for guests
    this.checkoutModal = page.locator('#checkoutModal');
    this.registerLoginModalLink = page.locator('#checkoutModal a[href="/login"]');

    // Checkout Details
    this.deliveryAddressList = page.locator('#address_delivery');
    this.billingAddressList = page.locator('#address_invoice');
    this.orderMessageTextarea = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.locator('a[href="/payment"]');

    // Payment fields
    this.nameOnCardInput = page.locator('input[name="name_on_card"]');
    this.cardNumberInput = page.locator('input[name="card_number"]');
    this.cvvInput = page.locator('input[name="cvc"]');
    this.expiryMonthInput = page.locator('input[name="expiry_month"]');
    this.expiryYearInput = page.locator('input[name="expiry_year"]');
    this.payAndConfirmButton = page.locator('button[data-qa="pay-button"]');

    // Success elements
    this.orderPlacedHeader = page.locator('h2[data-qa="order-placed"]');
    this.successMessage = page.locator('h2[data-qa="order-placed"] + p');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  async verifyCartPageVisible() {
    await expect(this.cartBreadcrumb).toBeVisible();
  }

  async verifyProductInCart(productName: string) {
    const productLocator = this.cartRows.locator(`text=${productName}`);
    await expect(productLocator).toBeVisible();
  }

  async verifyProductQuantity(index: number, quantity: string) {
    const row = this.cartRows.nth(index);
    const qtyText = await row.locator('.cart_quantity button').innerText();
    expect(qtyText.trim()).toBe(quantity);
  }

  async deleteProductByIndex(index: number) {
    const row = this.cartRows.nth(index);
    const deleteBtn = row.locator('.cart_quantity_delete');
    await deleteBtn.click();
    // Wait for the specific row to disappear from the cart
    await expect(row).not.toBeVisible();
  }

  async proceedToCheckoutGuest() {
    await this.proceedToCheckoutButton.click();
    await expect(this.checkoutModal).toBeVisible();
    await this.registerLoginModalLink.click();
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
    await expect(this.page.locator('.step-one h2', { hasText: 'Address Details' })).toBeVisible();
  }

  async verifyAddressDetails(addressInfo: {
    firstName: string;
    lastName: string;
    address1: string;
    city: string;
    state: string;
    zipcode: string;
    country: string;
    mobileNumber: string;
  }) {
    // Delivery address check
    const deliveryText = await this.deliveryAddressList.innerText();
    expect(deliveryText).toContain(`${addressInfo.firstName} ${addressInfo.lastName}`);
    expect(deliveryText).toContain(addressInfo.address1);
    expect(deliveryText).toContain(`${addressInfo.city} ${addressInfo.state} ${addressInfo.zipcode}`);
    expect(deliveryText).toContain(addressInfo.country);
    expect(deliveryText).toContain(addressInfo.mobileNumber);

    // Billing address check (usually the same in this flow)
    const billingText = await this.billingAddressList.innerText();
    expect(billingText).toContain(`${addressInfo.firstName} ${addressInfo.lastName}`);
  }

  async placeOrder(message: string) {
    await this.orderMessageTextarea.fill(message);
    await this.placeOrderButton.click();
    await expect(this.page.locator('.step-one h2', { hasText: 'Payment' })).toBeVisible();
  }

  async fillPaymentAndConfirm(payment: {
    name: string;
    cardNumber: string;
    cvv: string;
    expiryMonth: string;
    expiryYear: string;
  }) {
    await this.nameOnCardInput.fill(payment.name);
    await this.cardNumberInput.fill(payment.cardNumber);
    await this.cvvInput.fill(payment.cvv);
    await this.expiryMonthInput.fill(payment.expiryMonth);
    await this.expiryYearInput.fill(payment.expiryYear);
    await this.payAndConfirmButton.click();
  }

  async verifyOrderPlacedSuccessfully() {
    await expect(this.orderPlacedHeader).toBeVisible();
    await expect(this.successMessage).toContainText(/Congratulations! Your order has been confirmed/i);
    await this.continueButton.click();
  }
}
