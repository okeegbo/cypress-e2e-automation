export class LogoutPage {
  getMenuButton = () => cy.get("#react-burger-menu-btn");
  getLogoutButton = () => cy.get("#logout_sidebar_link");
  checkThatUserIsRedirectedToLoginPageAfterLogout = () => {
    cy.url().should("include", "/");
    cy.title().should("include", "Swag Labs");
  };

  logout = () => {
    this.getMenuButton().click();
    this.getLogoutButton().click();
  };
}
