class HomePage {
  visit() {
    return cy.env(["basicAuthUsername", "basicAuthPassword"]).then(
      ({ basicAuthUsername, basicAuthPassword }) =>
        cy.visit("/", {
          auth: {
            username: basicAuthUsername,
            password: basicAuthPassword,
          },
        }),
    );
  }

  openSignInModal() {
    return cy.get("button.header_signin").click();
  }
}

export default new HomePage();
