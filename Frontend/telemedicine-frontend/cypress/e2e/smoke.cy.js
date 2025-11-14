describe('Smoke Test', () => {
  it('should load the login page', () => {
    cy.visit('/')
    cy.contains('Telemedicine')
  })
})
