import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Products Search & Shopping Cart Flow', () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;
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
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    loginPage = new LoginPage(page);
    await homePage.visit();
    await homePage.verifyOnHomePage();
  });

  test('Test Case 4: Search Products and Add to Cart', async () => {
    await homePage.navigateToProducts();
    await productsPage.verifyProductsPageVisible();

    // Search for a product (e.g. "Tshirt")
    const searchKeyword = 'Tshirt';
    await productsPage.searchProduct(searchKeyword);

    // Verify searched products list is displayed
    const productCount = await productsPage.productItems.count();
    expect(productCount).toBeGreaterThan(0);

    // Add first searched product to cart
    await productsPage.addProductToCartByIndex(0);
    await productsPage.clickViewCartFromModal();

    // Verify product is in cart
    await cartPage.verifyCartPageVisible();
    
    // We expect at least one row in the cart
    const cartCount = await cartPage.cartRows.count();
    expect(cartCount).toBeGreaterThan(0);
  });

  test('Test Case 5: Place Order: Register while Checkout', async () => {
    // 1. Add product to cart from homepage
    // Let's go to products or home page and add a product
    await homePage.navigateToProducts();
    await productsPage.verifyProductsPageVisible();
    await productsPage.addProductToCartByIndex(0);
    await productsPage.clickViewCartFromModal();

    // 2. Verify cart page is displayed
    await cartPage.verifyCartPageVisible();

    // 3. Click Proceed to Checkout and then Register/Login
    await cartPage.proceedToCheckoutGuest();
    await loginPage.verifyLoginPageVisible();

    // 4. Register a new user
    const timestamp = Date.now();
    const userName = `CheckoutUser_${timestamp}`;
    const userEmail = `checkout_${timestamp}@example.com`;
    await loginPage.signupInitial(userName, userEmail);

    const addressDetails = {
      gender: 'Mr' as const,
      password: 'CheckoutPassword123',
      day: '1',
      month: 'January',
      year: '1980',
      firstName: 'Alice',
      lastName: 'Wonderland',
      company: 'Wonderland Corp',
      address1: '777 Rabbit Hole Lane',
      address2: 'Floor 1',
      country: 'Singapore',
      state: 'Central',
      city: 'Singapore City',
      zipcode: '123456',
      mobileNumber: '98765432',
    };

    await loginPage.fillAccountDetails(addressDetails);
    await loginPage.verifyAccountCreated();

    // 5. Verify "Logged in as username" at top
    await expect(loginPage.loggedInAsText).toContainText(userName, { timeout: 15000 });

    // 6. Go to cart page again and proceed to checkout
    await loginPage.navigateToCart();
    await cartPage.proceedToCheckout();

    // 7. Verify Address Details
    await cartPage.verifyAddressDetails(addressDetails);

    // 8. Place order with comment
    await cartPage.placeOrder('Please leave package at the front door.');

    // 9. Enter payment details
    await cartPage.fillPaymentAndConfirm({
      name: 'Alice Wonderland',
      cardNumber: '4111222233334444',
      cvv: '123',
      expiryMonth: '12',
      expiryYear: '2028',
    });

    // 10. Verify order placement and continue
    await cartPage.verifyOrderPlacedSuccessfully();

    // 11. Clean up: Delete account
    await loginPage.deleteAccount();
    await loginPage.verifyAccountDeleted();
  });
});
