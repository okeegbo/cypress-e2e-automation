/// <reference types="cypress" />
import { LoginPage, ProductsPage, CartPage } from "../../support/pages/index";
import { Users } from "../../fixtures/constants/index";
import { ProductData } from "../../fixtures/constants/saucedemo/product-data";

const loginPage = new LoginPage();
const productsPage = new ProductsPage();
const cartPage = new CartPage();

describe("Add Product to Cart", () => {
  const user = Users.standardUser;

  beforeEach(() => {
    loginPage.visit();
    loginPage.login(user.username, user.password);
  });

  it("should add backpack product to cart", () => {
    productsPage.addProductToCart(ProductData.products.backpack.id);
    productsPage.goToCart();

    cartPage.verifyCartItemCount(1);
  });

  it("should add multiple products to cart", () => {
    productsPage.addProductToCart(ProductData.products.backpack.id);
    productsPage.addProductToCart(ProductData.products.bikeLight.id);
    productsPage.addProductToCart(ProductData.products.boltTshirt.id);

    productsPage.goToCart();
    cartPage.getCartItemCount().should("equal", 3);
  });

  it("should display correct price for products", () => {
    const product = ProductData.products.backpack;

    productsPage.addProductToCart(product.id);
    productsPage.goToCart();

    cartPage.verifyCartItemPriceByIndex(0, product.price);
  });

  it("should display all product names in inventory", () => {
    // Verify all products are displayed on inventory page
    cy.get(".inventory_item_name").should("have.length.greaterThan", 0);
  });
});
