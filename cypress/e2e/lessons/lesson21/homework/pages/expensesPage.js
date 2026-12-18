class ExpensesPage {
  openFuelExpenses({ brand, model }) {
    const carName = `${brand} ${model}`;
    cy.url().should("include", "/panel/garage");

    cy
      .contains(".car.jumbotron", carName)
      .contains("button", "Add fuel expense")
      .click();

    return cy
      .get("ngb-modal-window app-add-expense-form select option:selected")
      .should("have.text", carName);
  }

  addFuelExpense(carUpdated) {
    cy.get(".modal-content").should("be.visible").contains("Add an expense");
    cy.get("#addExpenseMileage").clear().type(String(carUpdated.mileage));
    cy.get("#addExpenseLiters").clear().type(String(carUpdated.liters));
    cy.get("#addExpenseTotalCost").clear().type(String(carUpdated.totalCost));
    return cy
      .get('.modal-content button.btn.btn-primary[type="button"]')
      .should("be.visible")
      .and("be.enabled")
      .click();
  }
}

export default new ExpensesPage();
