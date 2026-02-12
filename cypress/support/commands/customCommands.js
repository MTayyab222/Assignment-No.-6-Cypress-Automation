// ─────────────────────────────────────────────────────────────────────────────
// Custom Commands for SauceDemo Automation
// These commands wrap common multi-step interactions for reuse across tests.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * cy.login(username, password)
 * Performs a complete login by visiting the page and submitting credentials.
 * 
 * @example cy.login('standard_user', 'secret_sauce')
 */
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/');
  cy.get('[data-test="username"]').clear().type(username);
  cy.get('[data-test="password"]').clear().type(password);
  cy.get('[data-test="login-button"]').click();
});

/**
 * cy.loginWithFixture(userKey)
 * Reads credentials from the testData.json fixture and performs login.
 * 
 * @param {string} userKey - key inside testData.json e.g. 'validUser', 'lockedUser'
 * @example cy.loginWithFixture('validUser')
 */
Cypress.Commands.add('loginWithFixture', (userKey) => {
  cy.fixture('testData').then((data) => {
    const user = data[userKey];
    cy.login(user.username, user.password);
  });
});

/**
 * cy.loginAsStandardUser()
 * Shortcut to log in with the standard (valid) test user.
 * 
 * @example cy.loginAsStandardUser()
 */
Cypress.Commands.add('loginAsStandardUser', () => {
  cy.loginWithFixture('validUser');
});

/**
 * cy.assertOnInventoryPage()
 * Asserts that the current page is the inventory/products page.
 * 
 * @example cy.assertOnInventoryPage()
 */
Cypress.Commands.add('assertOnInventoryPage', () => {
  cy.url().should('include', '/inventory.html');
  cy.get('[data-test="title"]').should('have.text', 'Products');
  cy.get('[data-test="inventory-container"]').should('be.visible');
});

/**
 * cy.assertLoginError(expectedMessage)
 * Asserts that an error message is shown on the login page.
 * 
 * @param {string} expectedMessage - the expected error text
 * @example cy.assertLoginError('Epic sadface: Username is required')
 */
Cypress.Commands.add('assertLoginError', (expectedMessage) => {
  cy.get('[data-test="error"]')
    .should('be.visible')
    .and('contain.text', expectedMessage);
});

/**
 * cy.addProductToCart(productName)
 * Adds a product to the cart from the inventory page by its name.
 * 
 * @param {string} productName - the full product name as shown on the page
 * @example cy.addProductToCart('Sauce Labs Backpack')
 */
Cypress.Commands.add('addProductToCart', (productName) => {
  cy.contains('[data-test="inventory-item"]', productName)
    .find('button')
    .should('have.text', 'Add to cart')
    .click();
});

/**
 * cy.removeProductFromCart(productName)
 * Removes a product from the cart by clicking Remove on the inventory page.
 * 
 * @param {string} productName
 * @example cy.removeProductFromCart('Sauce Labs Backpack')
 */
Cypress.Commands.add('removeProductFromCart', (productName) => {
  cy.contains('[data-test="inventory-item"]', productName)
    .find('button')
    .should('have.text', 'Remove')
    .click();
});

/**
 * cy.assertCartBadge(count)
 * Asserts the shopping cart badge shows the expected item count.
 * 
 * @param {number} count - expected count
 * @example cy.assertCartBadge(2)
 */
Cypress.Commands.add('assertCartBadge', (count) => {
  cy.get('[data-test="shopping-cart-badge"]')
    .should('be.visible')
    .and('have.text', String(count));
});

/**
 * cy.navigateToProduct(productName)
 * Clicks a product name on the inventory page to go to its detail page.
 * 
 * @param {string} productName
 * @example cy.navigateToProduct('Sauce Labs Backpack')
 */
Cypress.Commands.add('navigateToProduct', (productName) => {
  cy.contains('[data-test="inventory-item-name"]', productName).click();
  cy.url().should('include', '/inventory-item.html');
});

/**
 * cy.logout()
 * Logs out via the sidebar burger menu.
 * 
 * @example cy.logout()
 */
Cypress.Commands.add('logout', () => {
  cy.get('#react-burger-menu-btn').click();
  cy.get('[data-test="logout-sidebar-link"]').should('be.visible').click();
  cy.url().should('eq', Cypress.config('baseUrl') + '/');
});
