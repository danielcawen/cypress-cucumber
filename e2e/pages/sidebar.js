const usernameLabelLocator = '[data-test="sidenav-username"]';
const hamburgerMenuLocator = '[data-test="sidenav-toggle"]';

export async function verifyLoggedUser(username, isMobile) {
    if (isMobile) cy.get(hamburgerMenuLocator).click();
    cy.get(usernameLabelLocator).should('contain', username);
}