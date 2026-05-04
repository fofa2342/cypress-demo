# QuickCart — Cypress Demo App

A small but fully functional grocery shop built to demonstrate
[Cypress](https://www.cypress.io/) end-to-end testing in a live presentation.

- React + Vite frontend
- React Router for navigation
- Local-first state (LocalStorage) so the app runs without a backend
- 8 Cypress specs / 37 tests covering login, catalog, cart, checkout,
  network failures, navigation, and visual snapshots

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
```

Login with the demo account:

- Email: `demo@quickcart.com`
- Password: `demo1234`

---

## Run the tests

```bash
# Interactive runner (best for the demo)
npm run cy:open

# Headless full suite
npm run cy:run

# Boot dev server + run headless in one command (great for CI)
npm run test:e2e
```

All 37 tests should pass in roughly 40 seconds.

---

## Project layout

```text
.
├── index.html
├── package.json
├── vite.config.js
├── cypress.config.js
├── DEMO-SCRIPT.md            # speaker-ready presentation flow
├── cypress-demo-guide.md     # full reference document
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css
│   ├── components/
│   │   ├── Header.jsx
│   │   └── RequireAuth.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Products.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Confirmation.jsx
│   │   └── NotFound.jsx
│   ├── state/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   └── data/products.json
└── cypress/
    ├── e2e/
    │   ├── 01-auth.cy.js
    │   ├── 02-products.cy.js
    │   ├── 03-cart.cy.js
    │   ├── 04-checkout-validation.cy.js
    │   ├── 05-order-flow.cy.js          # headline happy path
    │   ├── 06-network-resilience.cy.js  # intercepts, slow API, retry
    │   ├── 07-navigation.cy.js
    │   └── 08-visual-showcase.cy.js     # screenshots + responsive
    ├── fixtures/
    │   ├── products.json
    │   └── customer.json
    └── support/
        ├── e2e.js
        └── commands.js
```

---

## What each spec is meant to demonstrate

| Spec | Showcases |
| --- | --- |
| `01-auth` | Form interaction, assertions, route guards, logout |
| `02-products` | Network stubbing, fixtures, search/filter/sort, fallback on API errors |
| `03-cart` | State persistence, dynamic totals, quantity controls |
| `04-checkout-validation` | Form validation, multiple field errors, error clearing |
| `05-order-flow` | The end-to-end customer journey with payload assertions |
| `06-network-resilience` | Forced 500s, slow responses, retry recovery |
| `07-navigation` | History, back/forward, deep links, 404 |
| `08-visual-showcase` | Screenshots at every step, multi-viewport captures |

---

## Custom Cypress commands

Defined in `cypress/support/commands.js`:

- `cy.loginByApi()` — fast programmatic login.
- `cy.loginByUi()` — full UI login when explicitly demoing it.
- `cy.resetCart()` — clear cart between tests.
- `cy.addProductByName(name)` — add a product from the catalog.
- `cy.demoShot(label)` — screenshot helper used by the visual showcase.

---

## API endpoints

The app calls two endpoints:

- `GET /api/products` — fetched on the products page. Cypress stubs this with
  `cypress/fixtures/products.json`. In dev with no backend, the app falls back
  to `src/data/products.json` automatically.
- `POST /api/orders` — called when placing an order. Cypress stubs this with
  `cy.intercept` to test success, failure, and slow responses.

---

## Demo materials

- `cypress-demo-guide.md` — full design and rationale document.
- `DEMO-SCRIPT.md` — speaker-ready 10–15 minute script, with talking points,
  running order, and FAQs.
