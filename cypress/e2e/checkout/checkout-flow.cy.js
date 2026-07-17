/// <reference types="cypress" />
import {
  LoginPage,
  ProductsPage,
  CartPage,
  CheckoutPage,
  CheckoutReviewPage,
  CheckoutCompletePage,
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

describe("Checkout Flow", () => {
  const user = Users.standardUser;

  beforeEach(() => {
    loginPage.visit();
    loginPage.login(user.username, user.password);
    productsPage.addProductToCart(ProductData.products.backpack.id);
    productsPage.goToCart();
    cartPage.goToCheckout();
  });

  it("should fill checkout information and proceed to review", () => {
    const checkoutInfo = CheckoutData.validCheckout;

    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    checkoutPage.submitCheckoutInfo();

    // Verify we're on review page
    checkoutReviewPage.verifyOrderReview();
  });

  it("should validate checkout form fields are populated", () => {
    const checkoutInfo = CheckoutData.validCheckout;

    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );

    // Verify fields have values
    checkoutPage
      .getFirstNameInput()
      .should("have.value", checkoutInfo.firstName);
    checkoutPage.getLastNameInput().should("have.value", checkoutInfo.lastName);
    checkoutPage
      .getPostalCodeInput()
      .should("have.value", checkoutInfo.postalCode);
  });

  it("should display checkout page title", () => {
    checkoutPage.getCheckoutTitle().should("be.visible");
  });

  it("should cancel checkout and return to cart", () => {
    const checkoutInfo = CheckoutData.validCheckout;
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );

    checkoutPage.cancelCheckout();

    // Should be back in cart
    cartPage.verifyOnCartPage();
  });

  it("should display order summary on review page", () => {
    const checkoutInfo = CheckoutData.validCheckout;
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    checkoutPage.submitCheckoutInfo();

    // Verify review page displays items
    checkoutReviewPage.getOrderSummary().should("be.greaterThan", 0);
  });

  it("should display subtotal, tax, and total on review page", () => {
    const checkoutInfo = CheckoutData.validCheckout;
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    checkoutPage.submitCheckoutInfo();

    // Verify pricing information is displayed
    checkoutReviewPage.getSubtotal().should("include", "$");
    checkoutReviewPage.getTax().should("include", "$");
    checkoutReviewPage.getOrderTotal().should("include", "$");
  });

  it("should complete order and navigate to confirmation page", () => {
    const checkoutInfo = CheckoutData.validCheckout;
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    checkoutPage.submitCheckoutInfo();
    checkoutReviewPage.completeOrder();
    checkoutCompletePage.validateOrderCompletion();
  });

  it("should handle special characters in checkout form", () => {
    const checkoutInfo = CheckoutData.specialCharsCheckout;
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );

    checkoutPage
      .getFirstNameInput()
      .should("have.value", checkoutInfo.firstName);
    checkoutPage.getLastNameInput().should("have.value", checkoutInfo.lastName);
    checkoutPage
      .getPostalCodeInput()
      .should("have.value", checkoutInfo.postalCode);
  });

  it("should cancel order from review page and return to inventory", () => {
    const checkoutInfo = CheckoutData.validCheckout;
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    checkoutPage.submitCheckoutInfo();

    checkoutReviewPage.cancelOrder();

    // Should be back on inventory page
    cartPage.verifyOnInventoryPage();
  });

  it("should display success message after order completion", () => {
    const checkoutInfo = CheckoutData.validCheckout;
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    checkoutPage.submitCheckoutInfo();
    checkoutReviewPage.completeOrder();

    // Verify success message
    checkoutCompletePage.getSuccessMessage().should("include", "Thank you");
  });

  it("should display pony express after order completion", () => {
    const checkoutInfo = CheckoutData.validCheckout;
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    checkoutPage.submitCheckoutInfo();
    checkoutReviewPage.completeOrder();

    // Verify checkmark/pony express is visible
    checkoutCompletePage.checkForCheckMark();
  });

  it("should navigate back to home from completion page", () => {
    const checkoutInfo = CheckoutData.validCheckout;
    checkoutPage.fillCheckoutInfo(
      checkoutInfo.firstName,
      checkoutInfo.lastName,
      checkoutInfo.postalCode,
    );
    checkoutPage.submitCheckoutInfo();
    checkoutReviewPage.completeOrder();

    checkoutCompletePage.backToHome();
  });
});
