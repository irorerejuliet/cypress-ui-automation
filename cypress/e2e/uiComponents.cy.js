/// <reference types="cypress" />
beforeEach('Open application', () => {
    cy.visit('/')
})

it('Input fileds', () => {
    cy.contains('Forms').click()
    cy.contains('Form Layouts').click()

    const name ='Juliet'
    cy.get("#inputEmail1")
      .type("irorerejuliet@gmail.com", { delay: 200 })
      .clear()
      .type("hello")
      .clear();
    cy.contains("nb-card", "Using the Grid").contains('Email').type(`${name}@test.com`);

   cy.get("#inputEmail1").should('not.have.value', '').clear().type('test@bondaracademy.com').press(Cypress.Keyboard.Keys.TAB);


   cy.contains("Auth").click();
   cy.contains("Login").click;

   cy.get('#input-email').type('irorerejuliet@gmail.com');
   cy.get('#input-password').type('welcome{enter}');
})


it('radio buttons', () => {
    cy.contains("Forms").click();
    cy.contains("Form Layouts").click();

     cy.contains("nb-card", "Using the Grid").find('[type="radio"]').then(allRadioButtons => {
        cy.wrap(allRadioButtons).eq(0).check({force:true}).should('be.checked')
        cy.wrap(allRadioButtons).eq(1).check({ force: true });
        cy.wrap(allRadioButtons).eq(0).should('not.be.checked');
        cy.wrap(allRadioButtons).eq(2).check('be.disabled');
     });

 cy.contains("nb-card", "Using the Grid").contains('label', 'Option 1').find('input').check({force:true})
     
})


it('checkboxes', () => {
    cy.contains('Modal & Overlays').click()
    cy.contains('Toastr').click()

    cy.get('[type="checkbox"]').check({force: true})
     cy.get('[type="checkbox"]').should('be.checked')
})


it('lists and dropdowns', () => {
    cy.contains('Modal & Overlays').click()
    cy.contains('Toastr').click()

    cy.contains('div', 'Toast type:').find('select').select('info').should('have.have', 'info')

    cy.contains('div', 'Position:').find('nb-select').click()
    cy.get('.opion-list').contains('bottom-right').click()
    cy.contains('div', 'Position').find('nb-select').should('have.text', 'bottom-right')

    cy.contains('div', 'Position:').find('nb-select').then(dropdown => {
        cy.wrap(dropdown).click()
        cy.get('.option-list nb-option').each((option, index, list) => {
            cy.wrap(option).click()
           if(index < list.lenght-1)
              cy.wrap(dropdown).click()
        })
    })
})

it.only('tooltips', () => {
    cy.contains('Modal & Overlays').click()
    cy.contains('Tooltip').click()

    cy.contains('button', 'Top').trigger('mouseenter',  {force: true})
    cy.get('nb-tooltip').should('have.text', 'This is a tooltip')
})
