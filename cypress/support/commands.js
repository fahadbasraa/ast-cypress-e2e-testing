// Custom commands (Part B, Task 2)

// A reusable login command so tests don't repeat username/password/submit.
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/');
  cy.get('#user-name').type(username);
  cy.get('#password').type(password);
  cy.get('#login-button').click();
});
