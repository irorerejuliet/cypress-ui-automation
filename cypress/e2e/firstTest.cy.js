/// <reference types="cypress" />

beforeEach("Open Test application", () => {
  cy.visit("/");
  cy.contains("Forms").click();
  cy.contains("Form Layouts").click();
});

it("Hello World 1", () => {
  // By Tag
  cy.get("input");

  // By ID
  cy.get("#inputEmail");

  // By class
  cy.get(".input-full-width");

  // Get ide bt entire class name
  cy.get(
    '[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]',
  );

  // By attribute
  cy.get("[fullwidth]");

  // By attribute with value
  cy.get('[placeholder="Email"]');

  // Combine attributes
  cy.get('[placeholder="Email"][fullwidth]');
  cy.get('input[placeholder="Email"]');

  //find by data-cy attribute
  cy.get('[data-cy="inputEmail1"]');
});

it("Cypress Locator Methods", () => {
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
});

it("cypress chain", () => {
  cy.get("#inputEmail1").parents("nb-card").find("button").click();

  cy.get("#inputEmail1")
    .parents("form")
    .find("nb-radio")
    .first()
    .should("have.text", "Option 1");
});

it.only("Reusing Locators", () => {
  //1. cypress Alias
  cy.get("#inputEmail1").as("inputEmail1");
  cy.get("@inputEmail1").parents("form").find("button");
  cy.get("@inputEmail1").parents("form").find("nb-radio");

  //2. Cyress then() method
  cy.get("#inputEmail1").then((inputEmail1) => {
    cy.wrap(inputEmail1).parents("form").find("button");
    cy.wrap(inputEmail1).parents("form").find("nb-radio");
    cy.wrap("Hello").should("equal", "Hello");
    cy.wrap(inputEmail1).as("inputEmail2");
  });

  cy.get("@inputEmail1").click();
});

it.only("Extracting values", () => {
  //1. Using a JQuery Method
  cy.get('[for="exampleInputEmail1"]').then((label) => {
    const emailLabel = label.text();
    console.log(emailLabel);
  });
});

//2. Uisng invoke command
cy.get('[for="exampleInputEmail1"]')
  .invoke("text")
  .then((emailLabel) => {
    console.log(emailLabel);
  });

// invoke attribute vale
cy.get((id = "exampleInputEmail1")).invoke();