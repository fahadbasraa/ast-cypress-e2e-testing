// Part B - Task 2: Assertions, Aliases & Custom Commands

describe('Assertions, aliases and custom commands', () => {
  beforeEach(() => {
    // uses the custom command from cypress/support/commands.js
    cy.login('standard_user', 'secret_sauce');
    cy.url().should('include', '/inventory.html');
  });

  // --- 3 different assertion types, each on a different element ---

  it('Assertion 1 (be.visible): the products title is visible', () => {
    cy.get('.title').should('be.visible');
  });

  it('Assertion 2 (have.text): the title reads "Products"', () => {
    cy.get('.title').should('have.text', 'Products');
  });

  it('Assertion 3 (have.attr): the cart link has its data-test attribute', () => {
    cy.get('.shopping_cart_link').should('have.attr', 'data-test', 'shopping-cart-link');
  });

  // --- Negative assertion ---

  it('Negative assertion: no cart badge exists when the cart is empty', () => {
    cy.get('.shopping_cart_badge').should('not.exist');
  });

  // --- Alias practice ---

  it('Alias: save the first item and reuse it later in the test', () => {
    cy.get('.inventory_item').first().as('firstItem');
    cy.get('@firstItem').find('button').click();
    cy.get('@firstItem').find('button').should('have.text', 'Remove');
    cy.get('.shopping_cart_badge').should('have.text', '1');
  });
});
