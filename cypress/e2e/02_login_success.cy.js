// ─────────────────────────────────────────────────────────────────────────────
// cypress/e2e/02_login_success.cy.js
// Task 3: Automate login success flow and homepage validation
// ─────────────────────────────────────────────────────────────────────────────

import LoginPage     from '../support/pages/LoginPage';
import InventoryPage from '../support/pages/InventoryPage';

describe('Login - Success Flow & Homepage Validation', () => {
  context('Successful Login', () => {
    it('should log in with standard_user and land on the inventory page', () => {
      cy.fixture('testData').then((data) => {
        LoginPage.visit();
        LoginPage.login(data.validUser.username, data.validUser.password);

        // Verify redirect to inventory page
        InventoryPage.assertOnInventoryPage();
      });
    });

    it('should log in using the cy.login() custom command', () => {
      cy.loginAsStandardUser();
      cy.assertOnInventoryPage();
    });

    it('should not show any error after a successful login', () => {
      cy.loginAsStandardUser();
      LoginPage.assertNoErrorMessage();
    });
  });

  context('Homepage / Inventory Page Validation', () => {
    beforeEach(() => {
      cy.loginAsStandardUser();
    });

    it('should display the Products page title', () => {
      InventoryPage.pageTitle.should('have.text', 'Products');
    });

    it('should show the app logo in the header', () => {
      InventoryPage.appLogo.should('be.visible').and('contain.text', 'Swag Labs');
    });

    it('should display exactly 6 products on the inventory page', () => {
      InventoryPage.assertAllProductsVisible();
    });

    it('should display all expected product names', () => {
      cy.fixture('testData').then((data) => {
        data.expectedProducts.forEach((productName) => {
          InventoryPage.assertProductVisible(productName);
        });
      });
    });

    it('should show the product sort dropdown', () => {
      InventoryPage.productSortDropdown.should('be.visible');
    });

    it('should show the shopping cart icon', () => {
      InventoryPage.shoppingCartLink.should('be.visible');
    });

    it('should show the burger menu button', () => {
      InventoryPage.burgerMenuButton.should('be.visible');
    });

    it('should start with an empty cart (no badge)', () => {
      InventoryPage.assertCartEmpty();
    });

    it('each product card should have a name, description, price, and Add to Cart button', () => {
      InventoryPage.inventoryItems.each(($item) => {
        cy.wrap($item).find('[data-test="inventory-item-name"]').should('not.be.empty');
        cy.wrap($item).find('[data-test="inventory-item-desc"]').should('not.be.empty');
        cy.wrap($item).find('[data-test="inventory-item-price"]').should('match', /\$\d/);
        cy.wrap($item).find('button').should('have.text', 'Add to cart');
      });
    });
  });

  context('Logout Flow', () => {
    it('should log out and return to the login page', () => {
      cy.loginAsStandardUser();
      cy.assertOnInventoryPage();

      InventoryPage.logout();

      // Confirm we are back on the login page
      LoginPage.assertPageIsVisible();
      cy.url().should('eq', Cypress.config('baseUrl') + '/');
    });

    it('should not be able to access inventory page after logout', () => {
      cy.loginAsStandardUser();
      cy.logout(); // uses custom command

      // Attempt direct navigation — should bounce back to login
      cy.visit('/inventory.html');
      cy.url().should('not.include', '/inventory.html');
    });
  });
});
