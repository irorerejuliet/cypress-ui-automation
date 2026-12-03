/// <reference types="cypress" />

beforeEach("Open Test application", () => {
  cy.visit("/");
  cy.contains("Forms").click();
  cy.contains("Form Layouts").click();
});

it("Hello World 1", () => {
  // By Tag
  cy.get('input');

  // By ID
  cy.get('#inputEmail');

  // By class
  cy.get('.input-full-width');

  // Get ide bt entire class name
   cy.get(
     '[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]',
   );

  // By attribute
  cy.get('[fullwidth]');

  // By attribute with value
  cy.get('[placeholder="Email"]');

  // Combine attributes
  cy.get('[placeholder="Email"][fullwidth]');
  cy.get('input[placeholder="Email"]');

  //find by data-cy attribute
  cy.get('[data-cy="inputEmail1"]');
});



it.only('Cypress Locator Methods', () => {
  // There are three method to locate element on cypres
  //get() - To find element on the webpage globally
  //find() - To find only the child elements
  //contains() - To find web elements by text 

  cy.contains('Sign in')
  cy.contains('[status="warning"]', 'Sign in');
  cy.contains('[nb-card"]', 'Horizontal form').find('button');
  cy.contains('[nb-card"]', "Horizontal form").contains('Sign in')
  cy.contains('[nb-card"]', "Horizontal form").get('button')
})