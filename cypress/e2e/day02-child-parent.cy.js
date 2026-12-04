/// <reference types="cypress" />



//.parent() vs .parents(): what's the difference?
  //Answer- Both are use to move to the top tree in a Dom, But, parent() is to select a particular parent element "goes up one level only, to the direct parent", .parents() is use to select all accestors of the current element move upward through the dom tree

  //Real reason: You have multiple forms on the page, and each form contains an input with the same class or structure. Starting from the correct form prevents Cypress from interacting with the wrong input
  
  //Choose the child chain approach when the parent is a reliable starting point
  //Choose the parent approach when you have identified a specific child and need to verify or interact with its surrounding container.

//Real reason: You locate a particular error message and need to verify that its associated form field wrapper displays an error state.

describe("Day 2: Child and parent elements", () => {
  beforeEach("Open test application", () => {
    cy.visit("/");
    cy.contains("Forms").click();
    cy.contains("Form Layouts").click();
  });


  //"finds Sign in going down from the card" and "finds Sign in going up from the input with .parents()"
  it("Child and Parent Element", () => {
    cy.contains("nb-card", "Using the Grid")
      .find("button")
      .contains("Sign in")
      .click();
  });

  //The parent Element select the current parent element, "goes up one level only, to the direct parent"
  it("Parent Element", () => {
    cy.get("#inputEmail1")
      .parents("nb-card")
      .find("button")
      .contains("Sign in")
      .click();
  });

  // .parent("nb-card") fails: Because it is not a direct parent and .parents is use to select the accestors of the element since it could not find it, it fails
});
