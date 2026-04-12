import { Given, When, And, Then } from "@badeball/cypress-cucumber-preprocessor";

import * as loginPage from "../pages/login";
import * as sidebarPage from "../pages/sidebar";

Given("I am at the login page", () => {
    cy.task("getEnvs", "BASE_URL").then(({ BASE_URL }) => {
        cy.visit(BASE_URL);
    });
});

When('I set a valid username and a valid password', () => {
    cy.task("getEnvs", ["VALID_USERNAME", "VALID_PASSWORD"]).then(({ VALID_USERNAME, VALID_PASSWORD }) => {
        loginPage.login(VALID_USERNAME, VALID_PASSWORD);
    });
});

Then('I should be redirected to the dashboard page', () => {
    const isMobile = Cypress.config("viewportWidth") < 768;
    cy.task("getEnvs", "VALID_USERNAME").then(({ VALID_USERNAME }) => {
        sidebarPage.verifyLoggedUser(`@${VALID_USERNAME}`, isMobile);
    });
});