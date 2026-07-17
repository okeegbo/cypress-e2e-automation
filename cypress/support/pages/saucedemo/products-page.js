import { UrlsPath } from "../../../fixtures/constants/index";

export class ProductsPage {
  getProductByName = (productName) =>
    cy.get(
      `[data-test="inventory-item-name"][data-test*="${productName}"], [data-test*="${productName}"]`,
    );

  getAddToCartButton = (productId) =>
    cy.get(`[data-test="add-to-cart-${productId}"]`);

  addProductToCart = (productId) => {
    this.getAddToCartButton(productId).click();
  };

  getShoppingCartLink = () => cy.get('[data-test="shopping-cart-link"]');

  getCartBadgeCount = () => {
    return cy.get('[data-test="shopping-cart-badge"]').then(($el) => {
      return $el.text();
    });
  };

  goToCart = () => {
    this.getShoppingCartLink().click();
    cy.url().should("include", UrlsPath.cartUrl || "/cart.html");
  };

  continueShopping = () => {
    cy.get('button:has-text("Continue Shopping")').click();
  };
}
