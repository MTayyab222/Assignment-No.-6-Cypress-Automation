// ─────────────────────────────────────────────────────────────────────────────
// cypress/e2e/04_e2e_full_flow.cy.js
// End-to-end test demonstrating full user journey using custom commands + POM
// ─────────────────────────────────────────────────────────────────────────────

import LoginPage        from '../support/pages/LoginPage';
import InventoryPage    from '../support/pages/InventoryPage';
import ProductDetailPage from '../support/pages/ProductDetailPage';
import CartPage         from '../support/pages/CartPage';

describe('End-to-End Full User Journey', () => {
  it('TC-01: Complete journey — login → browse → add to cart → view cart → logout', () => {
    // Step 1: Visit login page and verify it loads
    LoginPage.visit();
    LoginPage.assertPageIsVisible();

    // Step 2: Login with valid credentials using custom command
    cy.loginAsStandardUser();

    // Step 3: Verify landing on inventory page
    InventoryPage.assertOnInventoryPage();
    InventoryPage.assertAllProductsVisible();

    // Step 4: Navigate to a product detail page
    const product = 'Sauce Labs Backpack';
    cy.navigateToProduct(product);
    ProductDetailPage.assertFullProductDetails(product);

    // Step 5: Add product to cart from detail page
    ProductDetailPage.addToCart();
    ProductDetailPage.assertRemoveButton();
    cy.assertCartBadge(1);

    // Step 6: Go back to products
    ProductDetailPage.goBack();
    InventoryPage.assertOnInventoryPage();

    // Step 7: Add another product directly from inventory page
    cy.addProductToCart('Sauce Labs Fleece Jacket');
    cy.assertCartBadge(2);

    // Step 8: Go to cart and verify contents
    InventoryPage.goToCart();
    CartPage.assertOnCartPage();
    CartPage.assertCartItemCount(2);
    CartPage.assertProductInCart('Sauce Labs Backpack');
    CartPage.assertProductInCart('Sauce Labs Fleece Jacket');

    // Step 9: Logout
    cy.logout();
    LoginPage.assertPageIsVisible();
  });

  it('TC-02: Login failure then successful login using custom commands', () => {
    // Attempt login with wrong credentials
    cy.login('bad_user', 'bad_pass');
    cy.assertLoginError('Epic sadface: Username and password do not match any user in this service');

    // Now login correctly
    cy.loginAsStandardUser();
    cy.assertOnInventoryPage();
  });

  it('TC-03: Sort products and verify order before adding to cart', () => {
    cy.loginAsStandardUser();

    // Sort by price low to high
    InventoryPage.sortBy('Price (low to high)');
    InventoryPage.assertSortedByPriceLowToHigh();

    // Add the first (cheapest) product to cart
    cy.get('[data-test="inventory-item"]').first().find('button').click();
    cy.assertCartBadge(1);

    // Navigate to the product detail of the first item
    cy.get('[data-test="inventory-item"]').first().find('[data-test="inventory-item-name"]').click();
    ProductDetailPage.assertOnDetailPage();
    ProductDetailPage.assertRemoveButton(); // already added
  });
});
