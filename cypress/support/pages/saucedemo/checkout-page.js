import { UrlsPath } from "../../../fixtures/constants/index";

export class CheckoutPage {
  getFirstNameInput = () => cy.get('[data-test="firstName"]');

  getLastNameInput = () => cy.get('[data-test="lastName"]');

  getPostalCodeInput = () => cy.get('[data-test="postalCode"]');

  getCancelButton = () => cy.get('[data-test="cancel"]');

  fillCheckoutInfo = (firstName, lastName, zip) => {
    this.getFirstNameInput().type(firstName);
    this.getLastNameInput().type(lastName);
    this.getPostalCodeInput().type(zip);
  };

  getCheckoutTitle = () =>
    cy.get("span").contains("Checkout: Your Information");

  submitCheckoutInfo = () => {
    // Click the Continue submit input on the checkout page
    cy.get('[data-test="continue"]').click();
    cy.url().should(
      "include",
      UrlsPath.checkoutStepTwoUrl || "/checkout-step-two.html",
    );
  };

  cancelCheckout = () => {
    this.getCancelButton().click();
    cy.url().should("include", UrlsPath.cartUrl || "/cart.html");
  };

  validateRequiredFields = () => {
    cy.get('[data-test="firstName"]').should("have.value", "");
    cy.get('[data-test="lastName"]').should("have.value", "");
    cy.get('[data-test="postalCode"]').should("have.value", "");
  };
}
