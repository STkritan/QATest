export class LoginPage {
    userNamelocator = '[placeholder="Username"]'
    passwordlocator = '[placeholder="Password"]'
    loginlocator = "button[type='submit']"

    Ulogin(username, password) {
        cy.get(this.userNamelocator).clear().type(username)
        cy.get(this.passwordlocator).clear().type(password)
        cy.get(this.loginlocator).click({ force: true })  

    }
}
