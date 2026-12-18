/// <reference types="cypress" />

describe("Registration user", () => {
  beforeEach(() => {
    cy.visit("https://qauto.forstudy.space", {
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });

    cy.get("button.header_signin").click();
    cy.get(".modal-footer button").contains("Registration").click();
  });

  const getRegisterButton = () =>
    cy.get(".modal-footer button").contains("Register");

  const fillValidData = () => {
    cy.get("#signupName").clear().type("Valera");
    cy.get("#signupLastName").clear().type("Harley");
    cy.get("#signupEmail").clear().type("valeraharley@example.com");
    cy.get("#signupPassword").clear().type("Qwerty123@", { sensitive: true });
    cy.get("#signupRepeatPassword")
      .clear()
      .type("Qwerty123@", { sensitive: true });
  };

  it("registers successfully", () => {
        fillValidData();
    getRegisterButton().should("be.enabled").click();

    cy.url().should("include", "/panel/garage");
    cy.get(".modal-content").should("not.exist");
  });
});
