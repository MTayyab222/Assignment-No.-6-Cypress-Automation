/**
 * CartPage - Page Object Model for the SauceDemo Shopping Cart Page
 * URL: https://www.saucedemo.com/cart.html
 */
class CartPage {
  // ─── Selectors ────────────────────────────────────────────────────────────
  get pageTitle()        { return cy.get('[data-test="title"]'); }
  get cartItems()        { return cy.get('[data-test="cart-item"]'); }
  get continueShoppingButton() { return cy.get('[data-test="continue-shopping"]'); }
  get checkoutButton()   { return cy.get('[data-test="checkout"]'); }

  /**
   * Get a cart item row by product name
   * @param {string} name
   */
  getCartItemByName(name) {
    return cy.contains('[data-test="cart-item"]', name);
  }

  // ─── Actions ──────────────────────────────────────────────────────────────

  /**
   * Visit cart page directly
   */
  visit() {
    cy.visit('/cart.html');
  }

  /**
   * Remove an item from the cart by name
   * @param {string} productName
   */
  removeItem(productName) {
    this.getCartItemByName(productName).find('button').click();
  }

  /**
   * Click Continue Shopping
   */
  continueShopping() {
    this.continueShoppingButton.click();
  }

  /**
   * Click Checkout
   */
  proceedToCheckout() {
    this.checkoutButton.click();
  }

  // ─── Assertions ───────────────────────────────────────────────────────────

  /**
   * Assert the user is on the cart page
   */
  assertOnCartPage() {
    cy.url().should('include', '/cart.html');
    this.pageTitle.should('have.text', 'Your Cart');
  }

  /**
   * Assert the cart contains a specific number of items
   * @param {number} count
   */
  assertCartItemCount(count) {
    this.cartItems.should('have.length', count);
  }

  /**
   * Assert a specific product is in the cart
   * @param {string} productName
   */
  assertProductInCart(productName) {
    this.getCartItemByName(productName).should('be.visible');
  }

  /**
   * Assert the cart is empty
   */
  assertCartIsEmpty() {
    this.cartItems.should('not.exist');
  }
}

module.exports = new CartPage();
