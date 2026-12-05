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



it('Cypress Locator Methods', () => {
  // get() - Finds elements globally
  // find() - Finds descendant elements within the current subject
  // contains() - Finds elements by their text content

  
it("Cypress Locator Methods", () => {
  // Locate by text
  cy.contains("Sign in");

  // Locate by attribute and text
  cy.contains('[status="warning"]', "Sign in");

  // Find button inside Horizontal form card
  cy.contains("nb-card", "Horizontal form").find("button");

  // Find Sign in button inside Horizontal form card
  cy.contains("nb-card", "Horizontal form").contains("Sign in");

  // Find button inside Horizontal form card
  cy.contains("nb-card", "Horizontal form").find("button");
});

})

it.only("cypress chain", () => {
  cy.get("#inputEmail1").parents("nb-card").find("button").click();

  cy.get("#inputEmail1")
    .parents("form")
    .find("nb-radio")
    .first()
    .should("have.text", "Option 1");
});

