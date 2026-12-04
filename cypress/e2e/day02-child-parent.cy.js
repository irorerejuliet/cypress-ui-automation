/// <reference types="cypress" />


describe("Day 2: Child and parent elements", () => {
  beforeEach("Open test application", () => {
    cy.visit("/");
    cy.contains("Forms").click();
    cy.contains("Form Layouts").click();
  });

  //.parent() vs .parents(): what's the difference?
  //Answer- Both are use to move to the top tree in a Dom, But, parent() is to select a particular parent elent, .parents() is use to select all accestors of the current element move upward through the dom tree

  //"finds Sign in going down from the card" and "finds Sign in going up from the input with .parents()"
  it("Child  and Parent Element", () => {
    cy.contains("nb-card", "Using the Grid")
      .find("button")
      .contains("Sign in")
      .click();
  });

  //The parent Element select the current parent element i
  it("Parent Element", () => {
    cy.get("#inputEmail1")
      .parents("nb-card")
      .find("button")
      .contains("Sign in")
      .click();
  });

  // .parent("nb-card") fails: Because it is not a direct parent and .parents is use to select the accestors of the element since it could not find it, it fails
});
