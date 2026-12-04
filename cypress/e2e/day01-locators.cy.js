/// <reference types="cypress" />

// What's the difference between cy.get and .find()?
// cy.get always searches the whole page. .find() searches only inside the element before it in the chain.
// It doesn't find text; that's cy.contains.

// How many elements does cy.contains return, compared with cy.get?
// cy.contains returns only the first match. cy.get returns all matches on the page.

// Why did step 6 behave the way it did?
// .get() doesn't care what comes before it in the chain. It ignores the card and searches the whole page again.

describe("Day 1: Cypress locator methods", () => {
  beforeEach("Open test application", () => {
    cy.visit("/");
    cy.contains("Forms").click();
    cy.contains("Form Layouts").click();
  });

  it("finds elements with Cypress locator methods", () => {
    // Steps 1 and 2: cy.get by id and by attribute
    cy.get("#inputEmail1");
    cy.get('[placeholder="Email"]');

    // Step 3: text only, so it grabs the first "Sign in" button on the page
    cy.contains("Sign in");

    // Step 4: selector + text picks one specific "Sign in" button
    cy.contains('[status="warning"]', "Sign in").click();

    // Step 5: find the card, then search only inside it
    cy.contains("nb-card", "Horizontal form").find(".custom-checkbox");

    // Step 6: .find() counts buttons in the card, .get() counts buttons on the whole page
    cy.contains("nb-card", "Horizontal form")
      .find("button")
      .then((buttons) => {
        cy.log("find: " + buttons.length);
      });

    cy.contains("nb-card", "Horizontal form")
      .get("button")
      .then((buttons) => {
        cy.log("get: " + buttons.length);
      });
  });
});
