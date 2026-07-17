import { UrlsPath } from "../../../fixtures/constants/index";

export class CheckoutCompletePage {
  getSuccessMessage = () => {
    return cy.get(".complete-header").then(($el) => {
      return $el.text();
    });
  };

  getOrderConfirmation = () => {
    return cy.get(".complete-text").then(($el) => {
      return $el.text();
    });
  };

  validateOrderCompletion = () => {
    cy.get("h2").contains("Thank you for your order").should("be.visible");
    cy.url().should("include", UrlsPath.checkoutCompleteUrl);
  };

  getBackHomeButton = () => cy.get("button").contains("Back Home");

  backToHome = () => {
    this.getBackHomeButton().click();
    cy.url().should("include", UrlsPath.inventoryUrl);
  };

  checkForCheckMark = () => {
    cy.get(".pony_express").should("be.visible");
  };
}
