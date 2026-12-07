/// <reference types="cypress" />

describe('Find header buttons', () => {
    beforeEach(() => {
        cy.visit('https://qauto.forstudy.space', {
            auth: {
                username: 'guest',
                password: 'welcome2qauto'
            }
        });
    });

    it('looking for four buttons in the header', () => {
        cy.get('.header_inner button').should('have.length', 4)
            .and('be.visible');
    });

    it('finds two non-button links in the header', () => {
        cy.get('.header_inner a')
            .should('have.length', 2)
            .each(($link) => {
                expect($link.attr('href')).to.be.ok;
            });
    });


    it('finds seven links and no buttons in contacts', () => {
        cy.get('#contactsSection a').should('have.length', 7);
        cy.get('#contactsSection button').should('not.exist');
    });
});