/// <reference types="cypress" />

//what does Cypress do when an assertion fails at first?
//Cypress automatically retries it untill it pass or reaches the setTimeout, once the test did not pass and the timeout expires, cypress fails the test.

describe("Exectracting values from the webpage, assertions and Retry", () => {
    beforeEach("Open test Application", () => {
        cy.visit('/');
        cy.contains('Form').click();
        cy.contains("Form Layout").click();
    })


    it("Extracting values", () => {
      //1. Using a JQuery Method
      cy.get('[for="exampleInputEmail1"]').then((label) => {
        const emailLabel = label.text();
        console.log(emailLabel);
      });
    });


//2. Uisng invoke command
cy.get('[for="exampleInputEmail1"]').invoke('text').then(emailLabel => {
console.log(emailLabel)
});




})


