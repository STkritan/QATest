import { LoginPage } from "../Pages/LoginPage";
import { ForgotPasswordPage } from "../Pages/forgotPassword";


Cypress.Commands.add("login", () => {      
    
  const loginPage = new LoginPage();
  cy.visit(Cypress.config("baseUrl"));
  loginPage.Ulogin(Cypress.env("username"), Cypress.env("password"));
});

Cypress.Commands.add("requestPasswordReset", () => {
  const forgotPasswordPage = new ForgotPasswordPage();
  cy.visit(Cypress.config("baseUrl"));
  forgotPasswordPage.clickForgotPassword();
  forgotPasswordPage.enterUsernameForReset(Cypress.env("username"));
  forgotPasswordPage.clickResetPassword();
});
