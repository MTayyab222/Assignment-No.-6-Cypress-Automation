/**
 * ProductDetailPage - Page Object Model for the SauceDemo Product Detail Page
 * URL: https://www.saucedemo.com/inventory-item.html?id=...
 */
class ProductDetailPage {
  // ─── Selectors ────────────────────────────────────────────────────────────
  get productName()        { return cy.get('[data-test="inventory-item-name"]'); }
  get productDescription() { return cy.get('[data-test="inventory-item-desc"]'); }
  get productPrice()       { return cy.get('[data-test="inventory-item-price"]'); }
  get productImage()       { return cy.get('.inventory_details_img'); }
  get addToCartButton()    { return cy.get('[data-test="add-to-cart"]'); }
  get removeButton()       { return cy.get('[data-test="remove"]'); }
  get backButton()         { return cy.get('[data-test="back-to-products"]'); }
  get shoppingCartLink()   { return cy.get('[data-test="shopping-cart-link"]'); }
  get shoppingCartBadge()  { return cy.get('[data-test="shopping-cart-badge"]'); }

  // ─── Actions ──────────────────────────────────────────────────────────────

  /**
   * Click Add to Cart on the detail page
   */
  addToCart() {
    this.addToCartButton.click();
  }

  /**
   * Click Remove on the detail page
   */
  removeFromCart() {
    this.removeButton.click();
  }

  /**
   * Click Back to Products
   */
  goBack() {
    this.backButton.click();
  }

  /**
   * Click the cart icon
   */
  goToCart() {
    this.shoppingCartLink.click();
  }

  // ─── Assertions ───────────────────────────────────────────────────────────

  /**
   * Assert the page URL contains inventory-item
   */
  assertOnDetailPage() {
    cy.url().should('include', '/inventory-item.html');
  }

  /**
   * Assert the product name matches expected
   * @param {string} expectedName
   */
  assertProductName(expectedName) {
    this.productName.should('have.text', expectedName);
  }

  /**
   * Assert the product description is not empty
   */
  assertDescriptionVisible() {
    this.productDescription.should('be.visible').and('not.be.empty');
  }

  /**
   * Assert the product price matches expected pattern ($X.XX)
   */
  assertPriceVisible() {
    this.productPrice
      .should('be.visible')
      .invoke('text')
      .should('match', /^\$\d+\.\d{2}$/);
  }

  /**
   * Assert the product image is displayed
   */
  assertImageVisible() {
    this.productImage.should('be.visible');
  }

  /**
   * Assert "Add to cart" button is visible
   */
  assertAddToCartButton() {
    this.addToCartButton.should('be.visible').and('have.text', 'Add to cart');
  }

  /**
   * Assert "Remove" button appears after adding
   */
  assertRemoveButton() {
    this.removeButton.should('be.visible').and('have.text', 'Remove');
  }

  /**
   * Assert cart badge shows expected count
   * @param {number} count
   */
  assertCartBadge(count) {
    this.shoppingCartBadge.should('have.text', String(count));
  }

  /**
   * Assert all product detail components are present
   * @param {string} expectedName
   */
  assertFullProductDetails(expectedName) {
    this.assertOnDetailPage();
    this.assertProductName(expectedName);
    this.assertDescriptionVisible();
    this.assertPriceVisible();
    this.assertImageVisible();
    this.assertAddToCartButton();
  }
}

module.exports = new ProductDetailPage();
