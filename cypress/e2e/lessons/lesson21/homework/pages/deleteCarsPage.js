class DeleteCarsPage {
  deleteAllCars() {
    cy.url().should("include", "/panel/garage");

    return cy.get("body").then(($body) => {
      const count = $body.find(".car.jumbotron").length;
      if (!count) return;

      return cy
        .get(".car.jumbotron")
        .first()
        .find(".icon-edit")
        .click()
        .then(() => cy.contains(".btn-outline-danger", "Remove car").click())
        .then(() => cy.contains(".btn-danger", "Remove").click())
        .then(() =>
          cy.get("body").should(($updatedBody) => {
            if ($updatedBody.find(".car.jumbotron").length !== count - 1) {
              throw new Error("The car was not removed");
            }
          }),
        )
        .then(() => this.deleteAllCars());
    });
  }
}

export default new DeleteCarsPage();
