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

  //Why can't you store cy.get() or cy.contains() in a const like a normal variable?
  //We can not store cy.get() or cy.contains in a consta becuase Cypress is asynchronous in nature and it user query so whe have to concert that query to cypress chain and then reuse it like this cy.get(@inputEmail1). and javascript variable is synchronous
  //Alias vs .then(): what's the difference, and when would you pick each?
  //Answer:Alias is use to Retrives and resuse a variable. .then() is use to slect an already existing elent in an element 
  //Why shouldn't you chain more commands after .click() or .type()?
  //You should not chain more than  one commands aftre a click() because click is the the head of execution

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

  it.only("Reusing locators with then()", () => {
    cy.contains("nb-card", "Using the Grid").then((gridForm) => {
      cy.wrap(gridForm).find("#inputEmail1").type("irorerejuliet@gmail.com");
      cy.wrap(gridForm).find('[placeholder="Password"]').type("juliet123!");
      cy.wrap(gridForm).find("label", "Option 1").click;
      cy.wrap(gridForm)
        .contains("button", "Sign in")
        .click()
        .should("be.visible");
    });
  });
})
