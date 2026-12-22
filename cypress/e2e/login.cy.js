// Part B - Task 1: Login tests
// Each test uses cy.visit(), cy.get() and cy.should() at minimum.

describe('Login', () => {
  beforeEach(() => {
    cy.visit('/'); // baseUrl = https://www.saucedemo.com
  });

  it('Login Test 1: valid credentials land on the inventory page', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });

  it('Login Test 2: wrong password shows an error message', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('wrong_password');
    cy.get('#login-button').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username and password do not match');
  });

  it('Login Test 3: empty fields show a validation message', () => {
    cy.get('#login-button').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username is required');
  });
});
