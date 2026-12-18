class SignInModal {
  getSignInButton() {
    return cy.get(".modal-footer button").contains("Login");
  }

  fillCredentials() {
    return cy.env(["userEmail", "userPassword"]).then(
      ({ userEmail, userPassword }) => {
        cy.get("#signinEmail").clear().type(userEmail);
        cy.get("#signinPassword")
          .clear()
          .type(userPassword, { sensitive: true });
      },
    );
  }

  signIn() {
    return this.fillCredentials().then(() => {
      this.getSignInButton().should("be.enabled").click();
    });
  }
}

export default new SignInModal();
