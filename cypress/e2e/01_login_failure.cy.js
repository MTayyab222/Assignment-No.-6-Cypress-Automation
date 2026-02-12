// ─────────────────────────────────────────────────────────────────────────────
// cypress/e2e/01_login_failure.cy.js
// Task 2: Automate login failure scenarios
// ─────────────────────────────────────────────────────────────────────────────

import LoginPage from '../support/pages/LoginPage';

describe('Login - Failure Scenarios', () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  context('Invalid Credentials', () => {
    it('should show an error for incorrect username and password', () => {
      cy.fixture('testData').then((data) => {
        LoginPage.login(data.invalidUser.username, data.invalidUser.password);
        LoginPage.assertErrorMessage(data.errorMessages.invalidCredentials);
        LoginPage.assertErrorStylingOnInputs();
      });
    });

    it('should show an error for a locked-out user', () => {
      cy.fixture('testData').then((data) => {
        LoginPage.login(data.lockedUser.username, data.lockedUser.password);
        LoginPage.assertErrorMessage(data.errorMessages.lockedUser);
        LoginPage.assertErrorStylingOnInputs();
      });
    });
  });

  context('Empty Field Validation', () => {
    it('should show an error when username is missing', () => {
      cy.fixture('testData').then((data) => {
        LoginPage.enterPassword(data.validUser.password);
        LoginPage.clickLogin();
        LoginPage.assertErrorMessage(data.errorMessages.missingUsername);
      });
    });

    it('should show an error when password is missing', () => {
      cy.fixture('testData').then((data) => {
        LoginPage.enterUsername(data.validUser.username);
        LoginPage.clickLogin();
        LoginPage.assertErrorMessage(data.errorMessages.missingPassword);
      });
    });

    it('should show an error when both fields are empty', () => {
      cy.fixture('testData').then((data) => {
        LoginPage.clickLogin();
        LoginPage.assertErrorMessage(data.errorMessages.missingUsername);
      });
    });
  });

  context('Error Dismissal', () => {
    it('should clear the error message when the X button is clicked', () => {
      cy.fixture('testData').then((data) => {
        // Trigger an error first
        LoginPage.login(data.invalidUser.username, data.invalidUser.password);
        LoginPage.assertErrorMessage(data.errorMessages.invalidCredentials);

        // Close it
        LoginPage.closeErrorMessage();
        LoginPage.assertNoErrorMessage();
      });
    });

    it('should remove error styling from inputs after dismissing the error', () => {
      cy.fixture('testData').then((data) => {
        LoginPage.login(data.invalidUser.username, data.invalidUser.password);
        LoginPage.assertErrorStylingOnInputs();

        LoginPage.closeErrorMessage();
        LoginPage.assertErrorStylingCleared();
      });
    });
  });

  context('UI Validation', () => {
    it('should display the login form correctly', () => {
      LoginPage.assertPageIsVisible();
    });

    it('should stay on the login page after a failed login attempt', () => {
      cy.fixture('testData').then((data) => {
        LoginPage.login(data.invalidUser.username, data.invalidUser.password);
        cy.url().should('not.include', '/inventory.html');
        cy.url().should('eq', Cypress.config('baseUrl') + '/');
      });
    });
  });
});
