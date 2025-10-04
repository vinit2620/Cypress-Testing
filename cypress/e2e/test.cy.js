// Test-Suite: cypress/e2e/test.cy.js

describe('Basic Cypress Examples', () => {
    it('Visits example.com', () => {
        cy.visit('https://example.com')
        cy.contains('Example Domain')
    })

    it('Searches on Google', () => {
        cy.visit('https://www.google.com')
        cy.wait(4000)  // wait 2 seconds
        cy.get('input[name="q"]').type('Cypress testing{enter}')

    })
})
