/// <reference types="cypress" />



 //1. Why can't you store cy.get() or cy.contains() in a const like a normal variable?
  //We can not store cy.get() or cy.contains in a consta becuase Cypress is asynchronous in nature It queues a command and returns a chain (the ticket). The element only exists later, when the command runs.it like this cy.get. and javascript variable is synchronous
  //2. Alias vs .then(): what's the difference, and when would you pick each?
  //Answer:Alias is use to Retrives and resuse a variable. .then() it allows u to access the previous command, that is it allows u use result immediately inside a callback function  
  //3. Why shouldn't you chain more commands after .click() or .type()?
  //You should not chain more than  one commands aftre a click() because click they are action command and they interact with webpage and that those interactions can trigger DOM changes, so the element may no longer exist.
describe("Command Chains and reusing locatorss", () => {
  beforeEach("Open test application", () => {
    cy.visit("/");
    cy.contains("Form").click();
    cy.contains("Form Layout").click();
  });

  it("day03-chains-aliases -> types email into the Using the Grid card", () => {
    cy.contains("nb-card", "Using the Grid")
      .find("#inputEmail1")
      .type("irorerejuliet@gmail.com");
  });

 

  it("Reusing Locators with Alias", () => {
    const gridForm = cy.contains("nb-card", "Using the Grid");
    gridForm
      .contains("nb-card", "Using the Grid")
      .find("#inputEmail1")
      .type("irorerejuliet@gmail.com");
    cy.contains("nb-card", "Using the Grid").as("gridForm");

    // Enter email
    cy.get("@gridForm").find("#inputEmail1").type("irorerejuliet@gmail.com");

    // Enter password
    cy.get("@gridForm")
      .find('input[placeholder="Password"]')
      .type("juliet1234");
  });

  it("Reusing locators with then()", () => {
    cy.contains("nb-card", "Using the Grid").then((gridForm) => {
      cy.wrap(gridForm).find("#inputEmail1").type("irorerejuliet@gmail.com");
      cy.wrap(gridForm).find('[placeholder="Password"]').type("juliet123!");
      cy.wrap(gridForm).contains("label", "Option 1").click();
      cy.wrap(gridForm)
        .contains("button", "Sign in")
        .click()
        .should("be.visible");
    });
  });


  it("const fails when reused", () => {
    //Const can not be reused 
    // const gridForm = cy.contains("nb-card", "Using the Grid");
    // gridForm.find("#inputEmail1").type("test@test.com");
    // gridForm.find('[placeholder="Password"]').type("12345");
    // gridForm.find("label", "Option 1").click.contains("label", "Option 1").click();
   
  });

  
})
