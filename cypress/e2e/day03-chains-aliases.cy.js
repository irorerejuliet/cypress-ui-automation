/// <reference types="cypress" />

describe("Command Chains and reusing locatorss", () => {
  beforeEach("Open test application", () => {
    cy.visit("/");
    cy.contains("Form").click();
    cy.contains("Form Layout").click();
  });

  it("day03-chains-aliases", () => {
    cy.contains("nb-card", "Using the Grid")
      .find("#inputEmail1")
      .type("irorerejuliet@gmail.com");
  });

  

  
it.only("Reusing Locators with Alias", () => {
  cy.contains("nb-card", "Using the Grid").as("gridForm");

  // Enter email
  cy.get("@gridForm").find("#inputEmail1").type("irorerejuliet@gmail.com");

  // Enter password
  cy.get("@gridForm").find('input[placeholder="Password"]').type("juliet1234");
});

})