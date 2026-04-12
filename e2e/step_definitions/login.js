import { Given, When, And, Then } from "@badeball/cypress-cucumber-preprocessor";

import * as loginPage from "../pages/login";
import * as sidebarPage from "../pages/sidebar";

Given("I am at the login page", () => {
    cy.visit(Cypress.expose("BASE_URL"));
});

When('I set a valid username and a valid password', () => {
    cy.env(["VALID_USERNAME", "VALID_PASSWORD"]).then(({ VALID_USERNAME, VALID_PASSWORD }) => {
        cy.wrap(VALID_USERNAME).as("username");
        loginPage.login(VALID_USERNAME, VALID_PASSWORD);
    });
});

Then('I should be redirected to the dashboard page', () => {
    const isMobile = Cypress.config("viewportWidth") < 768;
    cy.get("@username").then((username) => {
        sidebarPage.verifyLoggedUser(`@${username}`, isMobile);
    });
});