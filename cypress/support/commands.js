// cypress/support/commands.js
// Custom Cypress commands go here. Example:
Cypress.Commands.add('login', (username, password) => {
  // implement login helper if needed
  cy.visit('/login')
  cy.get('input[name="username"]').type(username)
  cy.get('input[name="password"]').type(password)
  cy.get('button[type="submit"]').click()
})
