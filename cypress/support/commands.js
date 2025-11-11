import { LoginPage } from "../Pages/LoginPage";
Cypress.Commands.add("login", () => {      
    
  const loginPage = new LoginPage();
  cy.visit(Cypress.config("baseUrl"));
  loginPage.Ulogin(Cypress.env("username"), Cypress.env("password"));
});
