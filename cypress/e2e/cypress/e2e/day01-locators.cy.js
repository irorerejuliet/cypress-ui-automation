/// <reference types="cypress" />



// What's the difference between cy.get and .find()?
//cy.get is to get element globlally on the webpage 
//.Find is to find a partuclar text or element on a webpage
// How many elements does cy.contains return, compared with cy.get?
//Cy.contains can contain two element both the text and the tag name, but cy.get can get mutiple element
// Why did step 6 behave the way it did?
//Step 6 did not page because 
beforeEach("Open Test application", () => {
  cy.visit("/");
  cy.contains("Forms").click();
  cy.contains("Form Layouts").click();

});

it.only('cypress Locator methods', ()  => {
    cy.get("#inputEmail1");
    cy.get('[placeholder="Email"]');
    cy.contains('Sign in')
    cy.contains('[status="warning"]', "Sign in").click();
    cy.contains("nb-card", "Horizontal form").find(".custom-checkbox")
})
