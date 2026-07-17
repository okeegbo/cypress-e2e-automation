import { UrlsPath } from "../../../fixtures/constants/index";
export class LoginPage {
  getUsernameInputField = () => cy.get('[data-test="username"]');
  getPasswordInputField = () => cy.get('[data-test="password"]');
  getLoginButton = () => cy.get('[data-test="login-button"]');

  visit = () => {
    cy.visit("/");
    cy.title().should("include", "Swag Labs");
  };

  login = (username, password) => {
    this.getUsernameInputField().type(username);
    this.getPasswordInputField().type(password);
    this.getLoginButton().click();
  };

  checkThatUserIsRedirectedToInventoryPageAfterLogin = () => {
    cy.url().should("include", UrlsPath.inventoryUrl);
  };

  checkLockefOutUserErrorMessage = () => {
    cy.get('[data-test="error"]')
      .should(
        "have.text",
        "Epic sadface: Sorry, this user has been locked out.",
      )
      .should("be.visible");
  };
}
