/// <reference types="cypress" />
import { LoginPage, LogoutPage } from "../../support/pages/index";
import { Users } from "../../fixtures/constants/index";

const loginPage = new LoginPage();
const logoutPage = new LogoutPage();
const user = Users.standardUser;

describe("SauceDemo Login Tests", () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it("visits the baseUrl and checks the page title", () => {
    loginPage.login(user.username, user.password);
    loginPage.checkThatUserIsRedirectedToInventoryPageAfterLogin();
    logoutPage.logout();
    logoutPage.checkThatUserIsRedirectedToLoginPageAfterLogout();
  });
});
