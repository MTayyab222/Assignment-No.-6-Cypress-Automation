/**
 * LoginPage - Page Object Model for the SauceDemo Login Page
 * URL: https://www.saucedemo.com/
 */
class LoginPage {
  // ─── Selectors ────────────────────────────────────────────────────────────
  get usernameInput()    { return cy.get('[data-test="username"]'); }
  get passwordInput()    { return cy.get('[data-test="password"]'); }
  get loginButton()      { return cy.get('[data-test="login-button"]'); }
  get errorMessage()     { return cy.get('[data-test="error"]'); }
  get errorCloseButton() { return cy.get('.error-button'); }
  get loginLogo()        { return cy.get('.login_logo'); }
  get loginForm()        { return cy.get('.login-box'); }

  // ─── Actions ──────────────────────────────────────────────────────────────

  /**
   * Visit the login page
   */
  visit() {
    cy.visit('/');
  }

  /**
   * Type into the username field
   * @param {string} username
   */
  enterUsername(username) {
    this.usernameInput.clear().type(username);
  }

  /**
   * Type into the password field
   * @param {string} password
   */
  enterPassword(password) {
    this.passwordInput.clear().type(password);
  }

  /**
   * Click the login button
   */
  clickLogin() {
    this.loginButton.click();
  }

  /**
   * Perform a full login with given credentials
   * @param {string} username
   * @param {string} password
   */
  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }

  /**
   * Click the X to dismiss the error message
   */
  closeErrorMessage() {
    this.errorCloseButton.click();
  }

  // ─── Assertions ───────────────────────────────────────────────────────────

  /**
   * Assert the login page is visible
   */
  assertPageIsVisible() {
    this.loginLogo.should('be.visible').and('contain.text', 'Swag Labs');
    this.usernameInput.should('be.visible');
    this.passwordInput.should('be.visible');
    this.loginButton.should('be.visible');
  }

  /**
   * Assert an error message is shown
   * @param {string} expectedMessage
   */
  assertErrorMessage(expectedMessage) {
    this.errorMessage
      .should('be.visible')
      .and('contain.text', expectedMessage);
  }

  /**
   * Assert no error message is shown
   */
  assertNoErrorMessage() {
    this.errorMessage.should('not.exist');
  }

  /**
   * Assert input fields have the error styling (red border/icon)
   */
  assertErrorStylingOnInputs() {
    this.usernameInput.should('have.class', 'error');
    this.passwordInput.should('have.class', 'error');
  }

  /**
   * Assert error styling is cleared after closing the alert
   */
  assertErrorStylingCleared() {
    this.usernameInput.should('not.have.class', 'error');
    this.passwordInput.should('not.have.class', 'error');
  }
}

module.exports = new LoginPage();
