describe("Cypress Kitchen Sink demo", () => {
  it("finds elements by selector and text", () => {
    cy.visit("https://example.cypress.io/commands/querying");

    cy.get('[data-test-id="test-example"]')
      .should("have.class", "example")
      .and("have.attr", "data-test-id", "test-example");

    cy.get(".query-list")
      .contains("bananas")
      .should("have.class", "third");
  });

  it("types into an email field and checks its value", () => {
    cy.visit("https://example.cypress.io/commands/actions");

    cy.get(".action-email")
      .clear()
      .type("qa@example.com")
      .should("have.value", "qa@example.com");
  });

  it("selects an option from a dropdown", () => {
    cy.visit("https://example.cypress.io/commands/actions");

    cy.get(".action-select")
      .select("apples")
      .should("have.value", "fr-apples");
  });

  it("checks a checkbox", () => {
    cy.visit("https://example.cypress.io/commands/actions");

    cy.get('.action-checkboxes [type="checkbox"][value="checkbox1"]')
      .check()
      .should("be.checked");
  });

  it("asserts table content", () => {
    cy.visit("https://example.cypress.io/commands/assertions");

    cy.get(".assertion-table tbody tr:last")
      .should("have.class", "success")
      .find("td")
      .first()
      .should("have.text", "Column content");
  });
});
