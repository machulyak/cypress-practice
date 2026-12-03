/// <reference types="cypress" />

describe('Search elements practice', () => {
    beforeEach(() => {
        cy.visit('https://qauto.forstudy.space', {
            auth: {
                username: 'guest',
                password: 'welcome2qauto'
            }
        });
    });

    it('cy.get()', () => {
        cy.get('h1');
        cy.get('button');
    });

    it('cy.contains()', () => {
        // Знаходить елемент за текстом, а з другим аргументом — ще й за тегом.
        cy.contains('Do more!');
        cy.contains('h2', 'Contacts');
    });

    it('cy.find()', () => {
        // Шукає кнопку всередині знайденої секції.
        cy.get('section.section.hero').find('button');
        // Знаходить усі кнопки на сторінці.
        cy.get('button');
        // CSS-селектор кнопок, що є нащадками секції section.hero.
        cy.get('section.section.hero button');
    });

    // .only залишає запуск лише цього тесту; заберіть його, щоб запустити всі.
    it.only('cy.children()', () => {
        // Вибирає безпосередні дочірні посилання nav, не глибших нащадків.
        cy.get('nav').children('a');
    });
});