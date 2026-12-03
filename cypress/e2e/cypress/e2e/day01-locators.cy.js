/// <reference types="cypress" />



// What's the difference between cy.get and .find()?
// cy.get always searches the whole page. .find() searches only inside the element before it in the chain. It doesn't find text; that's cy.contains.
//.Find is to find a partuclar text or element on a webpage
// How many elements does cy.contains return, compared with cy.get?
//cy.contains returns only the first match. cy.get returns all matches on the webpage.
// Why did step 6 behave the way it did?
//Step 6 did not page because 
// 


describe("Day 1: Cypress locator methods", () => {
  beforeEach("Open Test application", () => {
  cy.visit("/");
  cy.contains("Forms").click();
  cy.contains("Form Layouts").click();

});



it.only("cypress Locator methods", () => {
  cy.get("#inputEmail1");
  cy.get('[placeholder="Email"]');
  cy.contains("Sign in");
  cy.contains('[status="warning"]', "Sign in").click();
  cy.contains("nb-card", "Horizontal form").find(".custom-checkbox");
});
 })


