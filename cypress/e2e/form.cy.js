// Part B - Task 1: Form test (checkout flow)

describe('Checkout form', () => {
  it('Form Test 1: completing checkout shows the order confirmation', () => {
    cy.visit('/');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    // add the first product and go to the cart
    cy.get('.inventory_item').first().find('button').click();
    cy.get('.shopping_cart_link').click();
    cy.get('#checkout').click();

    // fill out the form
    cy.get('#first-name').type('Fahad');
    cy.get('#last-name').type('Basraa');
    cy.get('#postal-code').type('36000');
    cy.get('#continue').click();

    // finish and assert the confirmation
    cy.get('#finish').click();
    cy.get('.complete-header').should('have.text', 'Thank you for your order!');
  });
});
