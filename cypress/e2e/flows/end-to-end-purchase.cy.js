/// <reference types="cypress" />
import {
  LoginPage,
  ProductsPage,
  CartPage,
  CheckoutPage,
  CheckoutReviewPage,
  CheckoutCompletePage,
  LogoutPage,
} from "../../support/pages/index";
import { Users } from "../../fixtures/constants/index";
import { ProductData } from "../../fixtures/constants/saucedemo/product-data";
import { CheckoutData } from "../../fixtures/constants/saucedemo/checkout-data";

const loginPage = new LoginPage();
const productsPage = new ProductsPage();
const cartPage = new CartPage();
const checkoutPage = new CheckoutPage();
const checkoutReviewPage = new CheckoutReviewPage();
const checkoutCompletePage = new CheckoutCompletePage();
const logoutPage = new LogoutPage();

describe("End-to-End: Complete Purchase Flow", () => {
  const user = Users.standardUser;
  const checkoutInfo = CheckoutData.validCheckout;
  const productId = ProductData.products.backpack.id;

  beforeEach(() => {
    loginPage.visit();
  });

  it("should complete a full purchase flow from login to order completion", () => {
    // Step 1: Login with standard user
    loginPage.login(user.username, user.password);
    loginPage.checkThatUserIsRedirectedToInventoryPageAfterLogin();

    // Step 2: Add product to cart
    productsPage.addProductToCart(productId);

    // Step 3: Navigate to cart
    productsPage.goToCart();

    // Step 4: Verify product is in cart and proceed to checkout
    cartPage.getCartItemCount().should("equal", 1);
    cartPage.goToCheckout();

    // Step 5: Fill checkout information
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    checkoutPage.submitCheckoutInfo();

    // Step 6: Review order and complete purchase
    checkoutReviewPage.verifyOrderReview();
    checkoutReviewPage.completeOrder();

    // Step 7: Validate order completion
    checkoutCompletePage.validateOrderCompletion();
    checkoutCompletePage.checkForCheckMark();

    // Step 8: Return to home and logout
    checkoutCompletePage.backToHome();
    logoutPage.logout();
    logoutPage.checkThatUserIsRedirectedToLoginPageAfterLogout();
  });

  it("should allow user to add multiple products and complete purchase", () => {
    // Login
    loginPage.login(user.username, user.password);
    loginPage.checkThatUserIsRedirectedToInventoryPageAfterLogin();

    // Add multiple products
    productsPage.addProductToCart(ProductData.products.backpack.id);
    productsPage.addProductToCart(ProductData.products.bikeLight.id);

    // Go to cart and verify
    productsPage.goToCart();
    cartPage.getCartItemCount().should("equal", 2);

    // Proceed to checkout
    cartPage.goToCheckout();
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    checkoutPage.submitCheckoutInfo();

    // Complete order
    checkoutReviewPage.completeOrder();
    checkoutCompletePage.validateOrderCompletion();
  });

  it("should allow user to continue shopping from cart", () => {
    // Login and add product
    loginPage.login(user.username, user.password);
    productsPage.addProductToCart(ProductData.products.backpack.id);

    // Go to cart
    productsPage.goToCart();
    cartPage.getCartItemCount().should("equal", 1);

    // Continue shopping
    cartPage.continueShopping();

    // Should be back on inventory page
    cartPage.verifyOnInventoryPage();

    // Add another product
    productsPage.addProductToCart(ProductData.products.bikeLight.id);
    productsPage.goToCart();

    // Should now have 2 items
    cartPage.getCartItemCount().should("equal", 2);
  });

  it("should allow user to cancel checkout and return to cart", () => {
    // Login and add product
    loginPage.login(user.username, user.password);
    productsPage.addProductToCart(ProductData.products.backpack.id);
    productsPage.goToCart();

    // Go to checkout
    cartPage.goToCheckout();

    // Fill info but cancel
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    checkoutPage.cancelCheckout();

    // Should be back in cart
    cartPage.verifyOnCartPage();
    cartPage.getCartItemCount().should("equal", 1);
  });
});
