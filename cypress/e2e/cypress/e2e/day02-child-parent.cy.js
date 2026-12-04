/// <reference types="cypress" />


describe("Day 2: Child and parent elements", () => {
  beforeEach("Open test application", () => {
    cy.visit("/");
    cy.contains("Forms").click();
    cy.contains("Form Layouts").click();
  });

  //.parent() vs .parents(): what's the difference?
  //Answer- Both are use to move to the top tree in a Dom, But, parent() is to select a particular parent elent, .parents() is use to select all accestors of the current element move upward through the dom tree
  //Day 2 Child and parent element
  it("Child  and Parent Element", () => {
    cy.contains("nb-card", "Using the Grid")
      .find("button")
      .contains("Sign in")
      .click();
  });

  //Step2::Child chain: start from the "Using the Grid" card and get its Sign in button by going down through the elements. Click it.
  it("Parent Element", () => {
    cy.get("#inputEmail1")
      .parents("nb-card")
      .find("button")
      .contains("Sign in")
      .click();
  });
  //Step3::Parent: start from the Email input in that same card (#inputEmail1), go up to the card with .parents(), then find the Sign in button. Click it.
  it.only("Parents Element", () => {
    cy.get("#inputEmail1")
      .parent("nb-card")
      .find("button")
      .contains("Sign in")
      .click();
  });
  // .parent("nb-card") fails: Because it is not a direct parent and .parents is use to select the accestors of the element since it could not find it, it fails
});
