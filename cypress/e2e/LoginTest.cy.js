describe('Login Test', () => {
  it('should login successfully', () => {
    cy.login()

  })
    it('should request password reset', () => {
        cy.requestPasswordReset()
})
})