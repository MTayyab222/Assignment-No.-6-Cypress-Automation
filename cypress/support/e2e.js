// ─────────────────────────────────────────────────────────────────────────────
// cypress/support/e2e.js
// This file is automatically loaded before every test file.
// ─────────────────────────────────────────────────────────────────────────────

// Import Custom Commands
import './commands/customCommands';

// ─── Global Hooks ─────────────────────────────────────────────────────────────

/**
 * Before each test, clear cookies and localStorage to ensure a clean session.
 * This prevents test pollution / state leaking between specs.
 */
beforeEach(() => {
  cy.clearCookies();
  cy.clearLocalStorage();
});

// ─── Global Error Handling ────────────────────────────────────────────────────

// Optionally suppress uncaught exceptions from the app (use sparingly)
// Cypress.on('uncaught:exception', (err) => {
//   return false;  // prevent test from failing on app-level errors
// });
