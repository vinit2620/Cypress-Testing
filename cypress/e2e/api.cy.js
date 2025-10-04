describe('API Testing', () => {
    it('GET request to JSONPlaceholder', () => {
        cy.request('https://jsonplaceholder.typicode.com/posts/1')
            .its('status')
            .should('equal', 200)
    })

    it('POST request to JSONPlaceholder', () => {
        cy.request('POST', 'https://jsonplaceholder.typicode.com/posts', {
            title: 'foo',
            body: 'bar',
            userId: 1
        }).its('status').should('equal', 201)
    })
})
