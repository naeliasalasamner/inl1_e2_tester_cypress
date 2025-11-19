describe('Todo App', () => {
    beforeEach(() => {
        cy.task('resetDb')
        cy.visit('/')
    })

    // it('visar de två första seed-todos från databasen', () => {
    //     cy.get('[data-cy="todo-item"]').should('have.length', 2)
    // })

    // it('kan lägga till en ny todo', () => {
    //     cy.get('[data-cy="new-todo-title"]').type('Skriva Cypress-test')
    //     cy.get('[data-cy="new-todo-deadline"]').type('2025-12-31', { force: true })
    //     cy.get('[data-cy="add-todo-button"]').click()

    //     cy.get('[data-cy="todo-item"]').should('have.length', 3)
    //     cy.contains('Skriva Cypress-test')
    // })

    // it('validerar att titel och deadline krävs', () => {
    //     cy.get('[data-cy="new-todo-title"]').clear()
    //     cy.get('[data-cy="new-todo-deadline"]').clear()

    //     cy.get('[data-cy="new-todo-form"]').submit()

    //     cy.get('[data-cy="form-error"]')
    //         .should('be.visible')
    //         .and('contain', 'Du måste ange både namn och deadline')
    // })

    it('kan markerar en todo som klar och avmarkera den igen', () => {
        cy.get('[data-cy="todo-item"]').eq(1).as('todo')

        cy.get('@todo').find('[data-cy="todo-toggle"]').should('not.be.checked')

        cy.get('@todo').find('[data-cy="todo-toggle"]').check()
        cy.get('@todo').find('[data-cy="todo-toggle"]').should('be.checked')

        cy.get('@todo').find('[data-cy="todo-toggle"]').uncheck()
        cy.get('@todo').find('[data-cy="todo-toggle"]').should('not.be.checked')
    })

    it('har två seeds-todos där en är klar och en är inte', () => {
        cy.get('[data-cy="todo-item"]').should('have.length', 2)

        cy.get('[data-cy="todo-item"]')
            .first()
            .find('[data-cy="todo-toggle"]')
            .should('be.checked')

        cy.get('[data-cy="todo-item"]')
            .last()
            .find('[data-cy="todo-toggle"]')
            .should('not.be.checked')
    })

    it('kan ta bort en todo', () => {
        cy.get('[data-cy="todo-item"]').should('have.length', 2)
        cy.get('[data-cy="todo-item"]')
            .last()
            .find('[data-cy="todo-toggle"]')
            .click()

        cy.get('[data-cy="todo-item"]').should('have.length', 2)
    })

    it('visar overdue-indikator för todo med passerad deadline', () => {
        cy.get('[data-cy="new-todo-title"]').type('Gammal uppgift')
        cy.get('[data-cy="new-todo-deadline"]').type('2020-01-01')
        cy.get('[data-cy="add-todo-button"]').click()
    })

    it('kan filtrera på klara och ofärdiga todos', () => {
    // utgångsläge – två todos
    cy.get('[data-cy="todo-item"]').should('have.length', 2)

    // 🔹 Endast klara
    cy.get('[data-cy="filter-done"]').click()
    cy.get('[data-cy="todo-item"]').should('have.length', 1)
    cy.get('[data-cy="todo-item"]').each(($el) => {
        cy.wrap($el)
        .find('[data-cy="todo-toggle"]')
        .should('be.checked')
    })

    // 🔹 Endast ofärdiga
    cy.get('[data-cy="filter-todo"]').click()
    cy.get('[data-cy="todo-item"]').should('have.length', 1)
    cy.get('[data-cy="todo-item"]').each(($el) => {
        cy.wrap($el)
        .find('[data-cy="todo-toggle"]')
        .should('not.be.checked')
    })

    // 🔹 Alla igen
    cy.get('[data-cy="filter-all"]').click()
    cy.get('[data-cy="todo-item"]').should('have.length', 2)
    })


    it('kan sortera todos på namn', () => {
        cy.get('[data-cy="new-todo-title"]').type('AAA först i listan')
        cy.get('[data-cy="new-todo-deadline"]').type('2025-12-31')
        cy.get('[data-cy="add-todo-button"]').click()

        cy.get('[data-cy="sort-name"]').click()
        cy.get('[data-cy="todo-item"]')
            .first()
            .should('contain', 'AAA först i listan')
    })

    it.only('kan sortera todos på deadline', () => {
        cy.get('[data-cy="new-todo-title"]').type('Tidigt deadline-jobb')
        cy.get('[data-cy="new-todo-deadline"]').type('2020-01-01')
        cy.get('[data-cy="add-todo-button"]').click()
        cy.get('[data-cy="sort-deadline"]').click()

        cy.get('[data-cy="todo-item"]')
            .first()
            .should('contain', 'Tidigt deadline-jobb')
    })





})
