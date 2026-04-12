
const usernameInputLocator = '[data-test="signin-username"] input';
const passwordInputLocator = '[data-test="signin-password"] input';
const submitButtonLocator = '[data-test="signin-submit"]';
const signUpButtonLocator = '[data-test="signup"]';
const errorMessageLocator = '[data-test="signin-error"]';

export async function login(username, password) {
    cy.get(usernameInputLocator).type(username);
    cy.get(passwordInputLocator).type(password);
    cy.get(submitButtonLocator).click();
}

export async function verifyErrorMessage(errorMessage) {
    cy.get(errorMessageLocator).should('contain', errorMessage);
}

export async function goToSignUpPage() {
    cy.get(signUpButtonLocator).click();

    // due to an issue, a second click is needed to navigate to the signup page
    cy.get(signUpButtonLocator).click();
    cy.url().should("include", "/signup");
}
