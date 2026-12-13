/// <reference types="cypress" />

describe("Registration form", () => {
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

  const fillValidData = (email) => {
    cy.get("#signupName").clear().type("Valera");
    cy.get("#signupLastName").clear().type("Harley");
    cy.get("#signupEmail").clear().type(email);
    cy.get("#signupPassword").clear().type("Qwerty123@", { sensitive: true });
    cy.get("#signupRepeatPassword")
      .clear()
      .type("Qwerty123@", { sensitive: true });
  };

  it("validates empty name, wrong format and length", () => {
    cy.get("#signupName").clear().blur().should("have.class", "ng-invalid");

    cy.get("#signupName")
      .clear()
      .type("A")
      .blur()
      .should("have.class", "ng-invalid");

    cy.get("#signupName")
      .clear()
      .type("A".repeat(21))
      .blur()
      .should("have.class", "ng-invalid");

    cy.get("#signupName")
      .clear()
      .type("Тарас")
      .blur()
      .should("have.class", "ng-invalid");

    cy.get("#signupName")
      .clear()
      .type("ValeraValid")
      .blur()
      .should("have.class", "ng-valid");
  });

  it("validates empty last name, wrong format and length", () => {
    cy.get("#signupLastName").clear().blur().should("have.class", "ng-invalid");
    cy.get("#signupLastName")
      .clear()
      .type("A")
      .blur()
      .should("have.class", "ng-invalid");
    cy.get("#signupLastName")
      .clear()
      .type("A".repeat(21))
      .blur()
      .should("have.class", "ng-invalid");

    cy.get("#signupLastName")
      .clear()
      .type("Тарас")
      .blur()
      .should("have.class", "ng-invalid");

    cy.get("#signupLastName")
      .clear()
      .type("Harley")
      .blur()
      .should("have.class", "ng-valid");
  });

  it("requires a valid email", () => {
    cy.get("#signupEmail").clear().blur().should("have.class", "ng-invalid");
    cy.get("#signupEmail")
      .clear()
      .type("invalid-email")
      .blur()
      .should("have.class", "ng-invalid");

    cy.get("#signupEmail")
      .clear()
      .type(`valera.${Date.now()}@example.com`)
      .blur()
      .should("have.class", "ng-valid");
  });

  it("validates password length and required character groups", () => {
    cy.get("#signupPassword").clear().blur().should("have.class", "ng-invalid");
    cy.get("#signupPassword")
      .clear()

      .type("Abc123", { sensitive: true })
      .blur()
      .should("have.class", "ng-invalid");
    cy.get("#signupPassword")
      .clear()
      .type("Abcdefghijklmn12", { sensitive: true })
      .blur()
      .should("have.class", "ng-invalid");

    cy.get("#signupPassword")
      .clear()
      .type("abcdefg1", { sensitive: true })
      .blur()
      .should("have.class", "ng-invalid");
    cy.get("#signupPassword")
      .clear()
      .type("ABCDEFG1", { sensitive: true })
      .blur()
      .should("have.class", "ng-invalid");
    cy.get("#signupPassword")
      .clear()
      .type("Abcdefgh", { sensitive: true })
      .blur()
      .should("have.class", "ng-invalid");

    cy.get("#signupPassword")
      .clear()
      .type("Qwerty123@", { sensitive: true })
      .blur()
      .should("have.class", "ng-valid");
  });

  it("requires the repeated password to match", () => {
    cy.get("#signupPassword").clear().type("Qwerty123@", { sensitive: true });

    cy.get("#signupRepeatPassword")
      .clear()
      .blur()
      .should("have.class", "is-invalid");

    cy.get("#signupRepeatPassword")
      .clear()
      .type("Abcdefg2", { sensitive: true })
      .blur()
      .should("have.class", "is-invalid");

    cy.get("#signupRepeatPassword")
      .clear()
      .type("Qwerty123@", { sensitive: true })
      .blur()
      .should("have.class", "ng-valid")
      .and("not.have.class", "is-invalid");
  });

  it("does not enable registration for incomplete or invalid data", () => {
    fillValidData(`valera.invalid.${Date.now()}@example.com`);

    cy.get("#signupEmail").clear().type("invalid-email").blur();

    getRegisterButton().should("be.disabled");
  });

  it("registers a new user with a unique email", () => {
    const uniqueEmail = `valera.${Date.now()}@example.com`;

    fillValidData(uniqueEmail);
    getRegisterButton().should("be.enabled").click();

    cy.url().should("include", "/panel/garage");

    cy.get(".modal-content").should("not.exist");
  });
});
