/// <reference types="cypress" />
import { LoginPage, ProductsPage, CartPage } from "../../support/pages/index";
import { Users } from "../../fixtures/constants/index";
import { ProductData } from "../../fixtures/constants/saucedemo/product-data";

const loginPage = new LoginPage();
const productsPage = new ProductsPage();
const cartPage = new CartPage();

describe("Cart Operations", () => {
  const user = Users.standardUser;

  beforeEach(() => {
    loginPage.visit();
    loginPage.login(user.username, user.password);
    loginPage.checkThatUserIsRedirectedToInventoryPageAfterLogin();
  });

  it("should add a single product to cart", () => {
    const productId = ProductData.products.backpack.id;
    productsPage.addProductToCart(productId);

    // Navigate to cart and verify
    productsPage.goToCart();
    cartPage.getCartItemCount().should("equal", 1);
  });

  it("should add multiple products to cart", () => {
    productsPage.addProductToCart(ProductData.products.backpack.id);
    productsPage.addProductToCart(ProductData.products.bikeLight.id);
    productsPage.addProductToCart(ProductData.products.boltTshirt.id);

    productsPage.goToCart();
    cartPage.getCartItemCount().should("equal", 3);
  });

  it("should remove product from cart", () => {
    // Add two products
    productsPage.addProductToCart(ProductData.products.backpack.id);
    productsPage.addProductToCart(ProductData.products.bikeLight.id);

    // Go to cart
    productsPage.goToCart();
    cartPage.getCartItemCount().should("equal", 2);

    // Remove one product
    cartPage.removeProductFromCart(ProductData.products.backpack.id);

    // Should have 1 item left
    cartPage.getCartItemCount().should("equal", 1);
  });

  it("should display product price in cart", () => {
    const product = ProductData.products.backpack;

    productsPage.addProductToCart(product.id);
    productsPage.goToCart();

    // Verify the product price is displayed in cart via page object
    cartPage.verifyCartItemPriceByIndex(0, product.price);
  });

  it("should display multiple items with correct pricing", () => {
    const firstProduct = ProductData.products.backpack;
    const secondProduct = ProductData.products.bikeLight;

    productsPage.addProductToCart(firstProduct.id);
    productsPage.addProductToCart(secondProduct.id);

    productsPage.goToCart();
    cartPage.verifyCartItemCount(2);

    // Verify items are visible with fixture pricing
    cartPage.verifyCartItemsPrices([firstProduct, secondProduct]);
  });

  it("should navigate to checkout from cart", () => {
    productsPage.addProductToCart(ProductData.products.backpack.id);
    productsPage.goToCart();

    cartPage.goToCheckout();
    cartPage.verifyOnCheckoutPage();
  });

  it("should continue shopping and return to inventory", () => {
    productsPage.addProductToCart(ProductData.products.backpack.id);
    productsPage.goToCart();

    // Continue shopping
    cartPage.continueShopping();

    // Should be back on inventory
    cartPage.verifyOnInventoryPage();
  });
});
