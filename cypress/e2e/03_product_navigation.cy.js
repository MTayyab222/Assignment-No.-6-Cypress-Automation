// ─────────────────────────────────────────────────────────────────────────────
// cypress/e2e/03_product_navigation.cy.js
// Task 4: Automate product navigation and validation
// ─────────────────────────────────────────────────────────────────────────────

import InventoryPage    from '../support/pages/InventoryPage';
import ProductDetailPage from '../support/pages/ProductDetailPage';
import CartPage         from '../support/pages/CartPage';

describe('Product Navigation & Validation', () => {
  beforeEach(() => {
    cy.loginAsStandardUser();
    cy.assertOnInventoryPage();
  });

  // ─── Task 4a: Navigate to product detail via name link ─────────────────────
  context('Navigating to Product Detail Page', () => {
    it('should navigate to a product detail page by clicking the product name', () => {
      const productName = 'Sauce Labs Backpack';

      InventoryPage.clickProductName(productName);

      ProductDetailPage.assertFullProductDetails(productName);
    });

    it('should navigate to a product detail page by clicking the product image', () => {
      const productName = 'Sauce Labs Bike Light';

      InventoryPage.clickProductImage(productName);

      ProductDetailPage.assertOnDetailPage();
      ProductDetailPage.assertProductName(productName);
    });

    it('should show correct details for each product', () => {
      cy.fixture('testData').then((data) => {
        // Test the first product in the list
        const productName = data.expectedProducts[0];

        InventoryPage.clickProductName(productName);

        ProductDetailPage.assertProductName(productName);
        ProductDetailPage.assertDescriptionVisible();
        ProductDetailPage.assertPriceVisible();
        ProductDetailPage.assertImageVisible();
      });
    });
  });

  // ─── Task 4b: Back navigation from detail page ─────────────────────────────
  context('Back Navigation from Detail Page', () => {
    it('should return to the inventory page when Back to Products is clicked', () => {
      InventoryPage.clickProductName('Sauce Labs Fleece Jacket');
      ProductDetailPage.assertOnDetailPage();

      ProductDetailPage.goBack();

      InventoryPage.assertOnInventoryPage();
    });
  });

  // ─── Task 4c: Add to cart from detail page ─────────────────────────────────
  context('Add to Cart from Product Detail Page', () => {
    it('should add a product to cart from the detail page', () => {
      const productName = 'Sauce Labs Bolt T-Shirt';

      InventoryPage.clickProductName(productName);
      ProductDetailPage.assertAddToCartButton();
      ProductDetailPage.addToCart();

      ProductDetailPage.assertRemoveButton();
      ProductDetailPage.assertCartBadge(1);
    });

    it('should update the cart badge correctly when adding from detail page', () => {
      InventoryPage.clickProductName('Sauce Labs Onesie');
      ProductDetailPage.addToCart();

      cy.assertCartBadge(1);
    });

    it('should be able to remove product from the detail page', () => {
      InventoryPage.clickProductName('Sauce Labs Backpack');
      ProductDetailPage.addToCart();
      ProductDetailPage.assertRemoveButton();

      ProductDetailPage.removeFromCart();
      ProductDetailPage.assertAddToCartButton();
    });
  });

  // ─── Task 4d: Add to cart from inventory page ──────────────────────────────
  context('Add to Cart from Inventory Page', () => {
    it('should add a product to cart from the inventory page', () => {
      const productName = 'Sauce Labs Backpack';

      cy.addProductToCart(productName);

      cy.assertCartBadge(1);
      InventoryPage.assertRemoveButtonShown(productName);
    });

    it('should add multiple products to cart and update badge count', () => {
      cy.addProductToCart('Sauce Labs Backpack');
      cy.addProductToCart('Sauce Labs Bike Light');
      cy.addProductToCart('Sauce Labs Bolt T-Shirt');

      cy.assertCartBadge(3);
    });

    it('should decrement cart badge when a product is removed', () => {
      cy.addProductToCart('Sauce Labs Backpack');
      cy.addProductToCart('Sauce Labs Bike Light');
      cy.assertCartBadge(2);

      cy.removeProductFromCart('Sauce Labs Backpack');
      cy.assertCartBadge(1);
    });

    it('should remove the cart badge when all products are removed', () => {
      cy.addProductToCart('Sauce Labs Backpack');
      cy.assertCartBadge(1);

      cy.removeProductFromCart('Sauce Labs Backpack');
      InventoryPage.assertCartEmpty();
    });
  });

  // ─── Task 4e: Cart page validation ────────────────────────────────────────
  context('Shopping Cart Validation', () => {
    it('should display added products in the cart page', () => {
      const product1 = 'Sauce Labs Backpack';
      const product2 = 'Sauce Labs Fleece Jacket';

      cy.addProductToCart(product1);
      cy.addProductToCart(product2);

      InventoryPage.goToCart();

      CartPage.assertOnCartPage();
      CartPage.assertCartItemCount(2);
      CartPage.assertProductInCart(product1);
      CartPage.assertProductInCart(product2);
    });

    it('should show an empty cart when no items are added', () => {
      InventoryPage.goToCart();

      CartPage.assertOnCartPage();
      CartPage.assertCartIsEmpty();
    });

    it('should return to the inventory page from the cart via Continue Shopping', () => {
      InventoryPage.goToCart();
      CartPage.continueShopping();

      InventoryPage.assertOnInventoryPage();
    });
  });

  // ─── Task 4f: Product sorting ──────────────────────────────────────────────
  context('Product Sorting', () => {
    it('should sort products by Name (A to Z)', () => {
      InventoryPage.sortBy('Name (A to Z)');
      InventoryPage.assertSortedByNameAsc();
    });

    it('should sort products by Name (Z to A)', () => {
      InventoryPage.sortBy('Name (Z to A)');

      cy.get('[data-test="inventory-item-name"]').then(($items) => {
        const names = [...$items].map((el) => el.innerText);
        const sorted = [...names].sort().reverse();
        expect(names).to.deep.equal(sorted);
      });
    });

    it('should sort products by Price (low to high)', () => {
      InventoryPage.sortBy('Price (low to high)');
      InventoryPage.assertSortedByPriceLowToHigh();
    });

    it('should sort products by Price (high to low)', () => {
      InventoryPage.sortBy('Price (high to low)');

      cy.get('[data-test="inventory-item-price"]').then(($prices) => {
        const prices = [...$prices].map((el) => parseFloat(el.innerText.replace('$', '')));
        const sorted = [...prices].sort((a, b) => b - a);
        expect(prices).to.deep.equal(sorted);
      });
    });
  });
});
