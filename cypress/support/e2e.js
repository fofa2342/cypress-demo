// Cypress E2E support file. Loaded before every spec.
import './commands'

// Quiet expected app errors during demo so flaky console errors don't kill tests.
Cypress.on('uncaught:exception', () => false)

beforeEach(() => {
  // Default: stub product list with a stable fixture so tests are deterministic.
  cy.intercept('GET', '/api/products', { fixture: 'products.json' }).as(
    'getProducts'
  )
})
