describe('Todo App', () => {
  beforeEach(() => {
    cy.task('resetDb')
    cy.visit('/')
  })

  it('visar de två första seed-todos från databasen', () => {
    cy.get('[data-cy="todo-item"]').should('have.length', 2)
  })

  it('kan lägga till en ny todo', () => {
    cy.get('[data-cy="new-todo-title"]').type('Skriva Cypress-test')
    cy.get('[data-cy="new-todo-deadline"]').type('2025-12-31',{ force: true })
    cy.get('[data-cy="add-todo-button"]').click()

    cy.get('[data-cy="todo-item"]').should('have.length', 3)
    cy.contains('Skriva Cypress-test')
  })

it.only('validerar att titel och deadline krävs', () => {
  cy.get('[data-cy="new-todo-title"]').clear()
  cy.get('[data-cy="new-todo-deadline"]').clear()

  cy.get('[data-cy="new-todo-form"]').submit()

  cy.get('[data-cy="form-error"]')
    .should('be.visible')
    .and('contain', 'Du måste ange både namn och deadline')
})


  it('kan markerar en todo som klar och avmarkera den igen', () => {
    cy.get('[data-cy="todo-item"]').eq(1).as('todo')

    cy.get('@todo').find('[data-cy="todo-toggle"]').should('not.be.checked')

    cy.get('@todo').find('[data-cy="todo-toggle"]').check()
    cy.get('@todo').find('[data-cy="todo-toggle"]').should('be.checked')

    cy.get('@todo').find('[data-cy="todo-toggle"]').uncheck()
    cy.get('@todo').find('[data-cy="todo-toggle"]').should('not.be.checked')
  })
})
