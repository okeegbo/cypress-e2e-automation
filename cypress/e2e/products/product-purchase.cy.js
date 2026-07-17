/// <reference types="cypress" />
import { LoginPage, ProductsPage, CartPage } from "../../support/pages/index";
import { Users, ProductData } from "../../fixtures/constants/index";

const loginPage = new LoginPage();
const productsPage = new ProductsPage();
const cartPage = new CartPage();
const user = Users.standardUser;

const product = ProductData.products.backpack;

describe("SauceDemo Product Purchase Tests", () => {
  beforeEach(() => {
    loginPage.visit();
    loginPage.login(user.username, user.password);
  });

  it("should add the backpack product and verify it appears in cart", () => {
    productsPage.addProductToCart(product.id);
    productsPage.goToCart();

    cartPage.getCartItemCount().should("equal", 1);
    cartPage.verifyProductInCart(product.name);
  });
});
