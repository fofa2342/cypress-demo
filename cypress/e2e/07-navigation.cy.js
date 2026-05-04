/// <reference types="cypress" />

/**
 * 07 — Navigation and routing
 * Demonstrates: history, deep links, route guards, and 404s.
 */
describe('07 · Navigation', () => {
  it('redirects the root URL to /login when signed out', () => {
    cy.visit('/')
    cy.url().should('include', '/login')
  })

  it('navigates between products and cart via the header', () => {
    cy.loginByApi()
    cy.visit('/products')
    cy.wait('@getProducts')

    cy.get('[data-cy="nav-cart"]').click()
    cy.url().should('include', '/cart')

    cy.get('[data-cy="nav-products"]').click()
    cy.url().should('include', '/products')
  })

  it('supports browser back and forward', () => {
    cy.loginByApi()
    cy.visit('/products')
    cy.wait('@getProducts')
    cy.get('[data-cy="nav-cart"]').click()
    cy.go('back')
    cy.url().should('include', '/products')
    cy.go('forward')
    cy.url().should('include', '/cart')
  })

  it('shows a 404 page for unknown routes', () => {
    cy.visit('/this-route-does-not-exist', { failOnStatusCode: false })
    cy.get('[data-cy="not-found"]').should('be.visible')
    cy.get('[data-cy="back-home"]').click()
    cy.url().should('include', '/login')
  })
})
