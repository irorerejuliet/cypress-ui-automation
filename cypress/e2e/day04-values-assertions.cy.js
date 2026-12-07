/// <reference types="cypress" />

// What does Cypress do when an assertion fails at first?
// It retries the assertion until it passes or the timeout runs out
// (defaultCommandTimeout, 4s by default). If it still fails, the test fails.

describe("Extracting values from the webpage, assertions and retry", () => {
  beforeEach("Open test application", () => {
    cy.visit("/");
    cy.contains("Form").click();
    cy.contains("Form Layout").click();
  });

  it("Extracting values", () => {
    // 1. Using a jQuery method
    cy.get('[for="exampleInputEmail1"]').then((label) => {
      const emailLabel = label.text();
      console.log(emailLabel);
    });

    // 2. Using invoke command
    cy.get('[for="exampleInputEmail1"]')
      .invoke("text")
      .then((emailLabel) => {
        console.log(emailLabel);
      });

    // 3. Invoke text and save as alias
    cy.get('[for="exampleInputEmail1"]').invoke("text").as("emailLabel");
    cy.get("@emailLabel").should("contain", "Email address");

    // 4. Invoke attribute value
    cy.get("#exampleInputEmail1")
      .invoke("attr", "placeholder")
      .should("contain", "Email");
  });

  it("Timeout", () => {
    cy.contains("Modal & Overlays").click();
    cy.contains("Dialog").click();

    cy.contains('Open with delay 10 seconds').click()
    //  cy.contains("Open with delay 20 seconds").click();
    
  });
});
