/**
 * InventoryPage - Page Object Model for the SauceDemo Products / Inventory Page
 * URL: https://www.saucedemo.com/inventory.html
 */
class InventoryPage {
  // ─── Selectors ────────────────────────────────────────────────────────────
  get pageTitle()             { return cy.get('[data-test="title"]'); }
  get inventoryContainer()    { return cy.get('[data-test="inventory-container"]'); }
  get inventoryItems()        { return cy.get('[data-test="inventory-item"]'); }
  get productSortDropdown()   { return cy.get('[data-test="product-sort-container"]'); }
  get shoppingCartBadge()     { return cy.get('[data-test="shopping-cart-badge"]'); }
  get shoppingCartLink()      { return cy.get('[data-test="shopping-cart-link"]'); }
  get burgerMenuButton()      { return cy.get('#react-burger-menu-btn'); }
  get logoutLink()            { return cy.get('[data-test="logout-sidebar-link"]'); }
  get allItemsLink()          { return cy.get('[data-test="inventory-sidebar-link"]'); }
  get aboutLink()             { return cy.get('[data-test="about-sidebar-link"]'); }
  get resetAppStateLink()     { return cy.get('[data-test="reset-sidebar-link"]'); }
  get appLogo()               { return cy.get('.app_logo'); }

  // ─── Item-level helpers ───────────────────────────────────────────────────

  /**
   * Get item card by product name
   * @param {string} name - product name text
   */
  getItemByName(name) {
    return cy.contains('[data-test="inventory-item"]', name);
  }

  /**
   * Get the "Add to cart" button for a specific product
   * @param {string} productName
   */
  getAddToCartButtonFor(productName) {
    return this.getItemByName(productName).find('button');
  }

  /**
   * Get the price element for a specific product
   * @param {string} productName
   */
  getPriceFor(productName) {
    return this.getItemByName(productName).find('[data-test="inventory-item-price"]');
  }

  // ─── Actions ──────────────────────────────────────────────────────────────

  /**
   * Visit inventory page directly
   */
  visit() {
    cy.visit('/inventory.html');
  }

  /**
   * Click the product name/title to navigate to its detail page
   * @param {string} productName
   */
  clickProductName(productName) {
    cy.contains('[data-test="inventory-item-name"]', productName).click();
  }

  /**
   * Click the product image to navigate to its detail page
   * @param {string} productName
   */
  clickProductImage(productName) {
    this.getItemByName(productName).find('img').click();
  }

  /**
   * Add a specific product to cart
   * @param {string} productName
   */
  addToCart(productName) {
    this.getAddToCartButtonFor(productName).click();
  }

  /**
   * Remove a specific product from cart (when already added)
   * @param {string} productName
   */
  removeFromCart(productName) {
    this.getItemByName(productName).find('button').click();
  }

  /**
   * Sort products by option label
   * @param {'Name (A to Z)'|'Name (Z to A)'|'Price (low to high)'|'Price (high to low)'} option
   */
  sortBy(option) {
    this.productSortDropdown.select(option);
  }

  /**
   * Open the burger menu
   */
  openMenu() {
    this.burgerMenuButton.click();
  }

  /**
   * Logout via the sidebar menu
   */
  logout() {
    this.openMenu();
    this.logoutLink.should('be.visible').click();
  }

  /**
   * Click the cart icon to go to the cart
   */
  goToCart() {
    this.shoppingCartLink.click();
  }

  // ─── Assertions ───────────────────────────────────────────────────────────

  /**
   * Assert the user is on the inventory page
   */
  assertOnInventoryPage() {
    cy.url().should('include', '/inventory.html');
    this.pageTitle.should('be.visible').and('have.text', 'Products');
  }

  /**
   * Assert all 6 standard products are displayed
   */
  assertAllProductsVisible() {
    this.inventoryItems.should('have.length', 6);
  }

  /**
   * Assert a specific product is present on the page
   * @param {string} productName
   */
  assertProductVisible(productName) {
    this.getItemByName(productName).should('be.visible');
  }

  /**
   * Assert the cart badge shows the expected count
   * @param {number} count
   */
  assertCartBadge(count) {
    this.shoppingCartBadge.should('be.visible').and('have.text', String(count));
  }

  /**
   * Assert cart badge is not shown (0 items)
   */
  assertCartEmpty() {
    this.shoppingCartBadge.should('not.exist');
  }

  /**
   * Assert "Add to cart" button text after adding a product
   * @param {string} productName
   */
  assertRemoveButtonShown(productName) {
    this.getItemByName(productName)
      .find('button')
      .should('have.text', 'Remove');
  }

  /**
   * Assert items are sorted A→Z by name
   */
  assertSortedByNameAsc() {
    cy.get('[data-test="inventory-item-name"]').then(($items) => {
      const names = [...$items].map((el) => el.innerText);
      const sorted = [...names].sort();
      expect(names).to.deep.equal(sorted);
    });
  }

  /**
   * Assert items are sorted by price low→high
   */
  assertSortedByPriceLowToHigh() {
    cy.get('[data-test="inventory-item-price"]').then(($prices) => {
      const prices = [...$prices].map((el) => parseFloat(el.innerText.replace('$', '')));
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sorted);
    });
  }
}

module.exports = new InventoryPage();
