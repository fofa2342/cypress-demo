/// <reference types="cypress" />

/**
 * 02 — Product catalog
 * Demonstrates: network stubbing with fixtures, search, filter, sort,
 * dynamic UI assertions, list operations.
 */
describe('02 · Product catalog', () => {
  beforeEach(() => {
    cy.loginByApi()
    cy.resetCart()
    cy.visit('/products')
    cy.wait('@getProducts')
  })

  it('renders products from the stubbed API', () => {
    cy.get('[data-cy="product-card"]').should('have.length', 10)
    cy.get('[data-cy="result-count"]').should('contain.text', '10 items')
    cy.demoShot('02-catalog-loaded')
  })

  it('filters by search query', () => {
    cy.get('[data-cy="search-input"]').type('milk')
    cy.get('[data-cy="product-card"]').should('have.length', 1)
    cy.get('[data-cy="product-card"]').first().should('contain.text', 'Whole Milk')
  })

  it('shows an empty state when nothing matches', () => {
    cy.get('[data-cy="search-input"]').type('xyz-not-a-real-product')
    cy.get('[data-cy="empty-state"]').should('be.visible')
    cy.get('[data-cy="product-card"]').should('have.length', 0)
    cy.demoShot('02-empty-state')
  })

  it('filters by category', () => {
    cy.get('[data-cy="category-filter"]').select('Dairy')
    cy.get('[data-cy="product-card"]').should('have.length', 3)
    cy.get('[data-cy="product-card"]').each(($el) => {
      cy.wrap($el).should('contain.text', 'Dairy')
    })
  })

  it('sorts by price ascending', () => {
    cy.get('[data-cy="sort-select"]').select('price-asc')
    cy.get('[data-cy="product-price"]').then(($prices) => {
      const values = [...$prices].map((el) =>
        parseFloat(el.textContent.replace('$', ''))
      )
      const sorted = [...values].sort((a, b) => a - b)
      expect(values).to.deep.equal(sorted)
    })
  })

  it('combines filters and search', () => {
    cy.get('[data-cy="category-filter"]').select('Drinks')
    cy.get('[data-cy="search-input"]').type('coffee')
    cy.get('[data-cy="product-card"]').should('have.length', 1)
    cy.get('[data-cy="product-card"]').first().should('contain.text', 'Coffee Beans')
  })

  it('updates the cart badge when items are added', () => {
    cy.get('[data-cy="cart-badge"]').should('have.text', '0')
    cy.addProductByName('Whole Milk')
    cy.get('[data-cy="cart-badge"]').should('have.text', '1')
    cy.addProductByName('Croissant')
    cy.get('[data-cy="cart-badge"]').should('have.text', '2')
    cy.get('[data-cy="toast"]').should('contain.text', 'Added Croissant')
    cy.demoShot('02-added-to-cart')
  })

  it('falls back gracefully when the API errors', () => {
    cy.intercept('GET', '/api/products', { statusCode: 500, body: {} }).as(
      'productsFail'
    )
    cy.visit('/products')
    cy.wait('@productsFail')
    // The app falls back to local seed data; user still sees products.
    cy.get('[data-cy="product-card"]').its('length').should('be.greaterThan', 0)
  })
})
