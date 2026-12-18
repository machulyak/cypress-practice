class AddNewCarPage {
  openForm() {
    cy.url().should("include", "/panel/garage");
    cy.contains("button", "Add car").click();
    return cy.get(".modal-content").should("be.visible");
  }

  addCar({ brand, model, mileage }) {
    this.openForm();
    cy.get("#addCarBrand").select(brand);
    cy.get("#addCarModel").select(model);
    cy.get("#addCarMileage").clear().type(String(mileage));

    return cy.contains(".modal-content button", "Add").click();
  }
}

export default new AddNewCarPage();
