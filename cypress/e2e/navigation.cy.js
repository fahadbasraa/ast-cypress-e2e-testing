// Part B - Task 1: Navigation tests

describe('Navigation', () => {
  beforeEach(() => {
    // log in before each navigation test
    cy.visit('/');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');
  });

  it('Navigation Test 1: opening the burger menu reveals the About link', () => {
    cy.get('#react-burger-menu-btn').click();
    cy.get('#about_sidebar_link')
      .should('be.visible')
      .and('have.attr', 'href', 'https://saucelabs.com/');
  });

  it('Navigation Test 2: visit the cart page, then return to products', () => {
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');

    cy.get('#continue-shopping').click();
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });
});
