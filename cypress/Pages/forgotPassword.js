export class ForgotPasswordPage {

    forgotPasswordButtonLocator = ".oxd-text.oxd-text--p.orangehrm-login-forgot-header"
    ResetPasswordUsernameLocator = '[placeholder="Username"]'
    ResetPasswordButtonLocator = "button[type='submit']"
    clickForgotPassword() {
        cy.get(this.forgotPasswordButtonLocator).click()
    }
    enterUsernameForReset(username) {
        cy.get(this.ResetPasswordUsernameLocator).clear().type(username)
    }
    clickResetPassword() {
        cy.get(this.ResetPasswordButtonLocator).click()
    }
    }