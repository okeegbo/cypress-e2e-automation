import { UrlsPath } from "../../../fixtures/constants/index";

export class CheckoutReviewPage {
  getOrderSummary = () => {
    return cy.get('[data-test*="inventory-item"]').then(($items) => {
      return $items.length;
    });
  };

  getOrderTotal = () => {
    return cy.get(".summary_total_label").then(($el) => {
      return $el.text();
    });
  };

  getFinishButton = () => cy.get("button").contains("Finish");

  completeOrder = () => {
    this.getFinishButton().click();
    cy.url().should(
      "include",
      UrlsPath.checkoutCompleteUrl || "/checkout-complete.html",
    );
  };

  getCancelButton = () => cy.get('[data-test="cancel"]');

  cancelOrder = () => {
    this.getCancelButton().click();
    cy.url().should("include", UrlsPath.inventoryUrl || "/inventory.html");
  };

  verifyOrderReview = () => {
    cy.get("span").contains("Checkout: Overview").should("be.visible");
  };

  getSubtotal = () => {
    return cy.get(".summary_subtotal_label").then(($el) => {
      return $el.text();
    });
  };

  getTax = () => {
    return cy.get(".summary_tax_label").then(($el) => {
      return $el.text();
    });
  };
}
