# Cypress SauceDemo Automation — Assignment No. 6

UI test automation for [SauceDemo](https://www.saucedemo.com) using **Cypress**, the **Page Object Model (POM)**, and **custom reusable commands**.

---

## 📁 Project Structure

```
cypress-saucedemo/
├── cypress/
│   ├── e2e/                          # Test spec files
│   │   ├── 01_login_failure.cy.js    # Task 2 — Login failure scenarios
│   │   ├── 02_login_success.cy.js    # Task 3 — Login success + homepage validation
│   │   ├── 03_product_navigation.cy.js  # Task 4 — Product navigation & validation
│   │   └── 04_e2e_full_flow.cy.js    # Full end-to-end journey tests
│   │
│   ├── fixtures/
│   │   └── testData.json             # Centralised test data & credentials
│   │
│   └── support/
│       ├── commands/
│       │   └── customCommands.js     # Task 5 — Reusable custom commands
│       ├── pages/                    # Task 6 — Page Object Model (POM)
│       │   ├── LoginPage.js
│       │   ├── InventoryPage.js
│       │   ├── ProductDetailPage.js
│       │   └── CartPage.js
│       └── e2e.js                    # Global support file + hooks
│
├── cypress.config.js                 # Cypress configuration
├── package.json
└── README.md
```

---

## ⚙️ Setup

### Prerequisites
- Node.js (v18+)
- npm

### Installation
```bash
# 1. Clone the repository
git clone <your-repo-url>
cd cypress-saucedemo

# 2. Install dependencies
npm install
```

---

## ▶️ Running Tests

| Command | Description |
|---|---|
| `npm run cy:open` | Open the Cypress Test Runner (interactive mode) |
| `npm run cy:run` | Run all tests headlessly |
| `npm run cy:run:headed` | Run all tests with browser visible |
| `npm run cy:run:chrome` | Run all tests in Chrome |

---

## ✅ Tasks Completed

### Task 1 — Setup Cypress Project
- Cypress installed as a dev dependency
- `cypress.config.js` configured with `baseUrl`, viewport, and timeouts
- Folder structure follows Cypress best practices

### Task 2 — Login Failure Scenarios (`01_login_failure.cy.js`)
Covers:
- Invalid username/password → error message shown
- Locked-out user → specific error message shown
- Missing username → validation error
- Missing password → validation error
- Both fields empty → validation error
- Error dismissal via X button → error cleared and input styling removed

### Task 3 — Login Success & Homepage Validation (`02_login_success.cy.js`)
Covers:
- Successful login redirects to `/inventory.html`
- Page title shows "Products"
- App logo displayed
- All 6 product cards visible
- Sort dropdown and cart icon present
- Cart starts empty
- Each product card has name, description, price, and Add to Cart button
- Logout via burger menu returns to login page
- Direct navigation after logout redirects back to login

### Task 4 — Product Navigation & Validation (`03_product_navigation.cy.js`)
Covers:
- Navigate to product detail by clicking product name
- Navigate to product detail by clicking product image
- Product detail page shows name, description, price, image, and Add to Cart button
- Back to Products returns to inventory
- Add to cart from detail page — button switches to Remove
- Cart badge increments/decrements correctly
- Multiple products in cart tracked accurately
- Shopping cart page shows correct items and count
- All 4 sort options (name A→Z, Z→A, price low→high, high→low) work correctly

### Task 5 — Custom Commands (`cypress/support/commands/customCommands.js`)

| Command | Description |
|---|---|
| `cy.login(username, password)` | Login with explicit credentials |
| `cy.loginWithFixture(userKey)` | Login using fixture data key |
| `cy.loginAsStandardUser()` | Shortcut for standard user login |
| `cy.assertOnInventoryPage()` | Assert URL + title + container |
| `cy.assertLoginError(message)` | Assert error message text |
| `cy.addProductToCart(name)` | Add a product by name on inventory page |
| `cy.removeProductFromCart(name)` | Remove a product by name on inventory page |
| `cy.assertCartBadge(count)` | Assert cart badge count |
| `cy.navigateToProduct(name)` | Click product name and assert detail URL |
| `cy.logout()` | Logout via sidebar menu |

### Task 6 — Page Object Model (`cypress/support/pages/`)

Each page class encapsulates its own **selectors** and **actions/assertions**:

| Page Class | Covers |
|---|---|
| `LoginPage.js` | Login form selectors, login(), error assertions |
| `InventoryPage.js` | Product list, sort, cart icon, logout |
| `ProductDetailPage.js` | Product detail, add/remove cart, back button |
| `CartPage.js` | Cart items, continue shopping, checkout |

---

## 🔑 Test Credentials

All credentials are stored in `cypress/fixtures/testData.json`.

| User | Username | Password |
|---|---|---|
| Standard (valid) | `standard_user` | `secret_sauce` |
| Locked out | `locked_out_user` | `secret_sauce` |
| Problem user | `problem_user` | `secret_sauce` |
| Performance glitch | `performance_glitch_user` | `secret_sauce` |

---

## 🛠️ Tech Stack

- **Cypress** v13.x — E2E testing framework
- **Page Object Model** — Maintainable test architecture
- **Custom Commands** — Reusable step abstractions
- **Fixtures** — Centralised test data management
