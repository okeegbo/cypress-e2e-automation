import { UrlsPath } from "../../../fixtures/constants/index";

export class CartPage {
  getCartIcon = () => cy.get('[data-test="shopping-cart-link"]');
  getCheckoutButton = () => cy.get('[data-test="checkout"]');
  getCancelButton = () => cy.get('[data-test="cancel"]');
  getContinueShoppingButton = () =>
    cy.get("button").contains("Continue Shopping");
  getCartItems = () => cy.get(".cart_item");
  getCartItemCount = () => cy.get(".cart_item").its("length");
  getSubtotal = () => cy.get(".summary_subtotal_label");
  getCartItemByName = (itemName) => cy.get(".cart_item").contains(itemName);
  getCartItemByIndex = (index) => this.getCartItems().eq(index);
  getCartItemPriceByIndex = (index) =>
    this.getCartItemByIndex(index).find(".inventory_item_price");
  getRemoveButton = (productId) => cy.get(`[data-test="remove-${productId}"]`);

  goToCheckout = () => {
    this.getCheckoutButton().click();
    cy.url().should(
      "include",
      UrlsPath.checkoutStepOneUrl || "/checkout-step-one.html",
    );
  };

  verifyCartItemCount = (count) => {
    this.getCartItems().should("have.length", count);
  };

  verifyCartItemPriceByIndex = (index, price) => {
    this.getCartItemPriceByIndex(index).should("contain", `$${price}`);
  };

  verifyCartItemsPrices = (products) => {
    products.forEach((product, index) => {
      this.verifyCartItemPriceByIndex(index, product.price);
    });
  };

  continueShopping = () => {
    this.getContinueShoppingButton().click();
  };

  removeProductFromCart = (productId) => {
    this.getRemoveButton(productId).click();
  };

  verifyCurrentUrlContains = (path) => {
    cy.url().should("include", path);
  };

  verifyOnCheckoutPage = () => {
    this.verifyCurrentUrlContains(UrlsPath.checkoutStepOneUrl);
  };

  verifyOnInventoryPage = () => {
    this.verifyCurrentUrlContains(UrlsPath.inventoryUrl);
  };

  verifyOnCartPage = () => {
    this.verifyCurrentUrlContains(UrlsPath.cartUrl);
  };

  verifyProductInCart = (itemName) => {
    this.getCartItems().should("contain.text", itemName);
  };
}
