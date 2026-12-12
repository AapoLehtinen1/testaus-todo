describe('ToDo-sovellus', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173');
    cy.clearLocalStorage();
    cy.reload();
  });

  it('Käyttäjä voi lisätä uuden tehtävän', () => {
    cy.get('#topic').type('Testaa sovellus');

    cy.get('#priority').select('high');

    cy.get('#status').select('todo');

    cy.get('#description').type('Tämä on end-to-end-testi');

    cy.get('#save-btn').click();

    cy.get('#task-list').should('contain', 'Testaa sovellus');
  });

  it('Käyttäjä voi muokata olemassa olevaa tehtävää', () => {
    cy.get('#topic').type('Vanha tehtävä');
    cy.get('#description').type('Vanha kuvaus');
    cy.get('#save-btn').click();

    cy.get('[data-action="edit"]').click();

    cy.get('#form-title').should('contain', 'Edit Task');

    cy.get('#topic').clear().type('Muokattu tehtävä');

    cy.get('#description').clear().type('Uusi kuvaus');

    cy.get('#save-btn').click();

    cy.get('#task-list').should('contain', 'Muokattu tehtävä');
    cy.get('#task-list').should('contain', 'Uusi kuvaus');

    cy.get('#task-list').should('not.contain', 'Vanha tehtävä');
  });

  it('Käyttäjä voi merkitä tehtävän valmiiksi ja palauttaa sen keskeneräiseksi', () => {
    cy.get('#topic').type('Testattava tehtävä');
    cy.get('#save-btn').click();

    cy.get('[data-action="complete"]').click();

    cy.get('[data-action="complete"]').should('contain', 'Undo');

    cy.get('[data-action="complete"]').click();

    cy.get('[data-action="complete"]').should('contain', 'Complete');
  });

  it('Käyttäjä voi poistaa tehtävän', () => {
    cy.get('#topic').type('Poistettava tehtävä');
    cy.get('#save-btn').click();

    cy.get('#task-list').should('contain', 'Poistettava tehtävä');

    cy.get('[data-action="delete"]').click();

    cy.get('#task-list').should('not.contain', 'Poistettava tehtävä');
  });
});
