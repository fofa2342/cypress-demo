/// <reference types="cypress" />

/**
 * 04 — Checkout validation
 * Demonstrates: form validation, multiple assertions, focused error messages.
 */
describe('04 · Checkout validation', () => {
  beforeEach(() => {
    cy.loginByApi()
    cy.resetCart()
    cy.visit('/products')
    cy.wait('@getProducts')
    cy.addProductByName('Whole Milk')
    cy.visit('/checkout')
  })

  it('shows errors for all required fields when submitting an empty form', () => {
    cy.get('[data-cy="submit-order"]').click()
    cy.get('[data-cy="error-fullName"]').should(
      'contain.text',
      'Full name is required'
    )
    cy.get('[data-cy="error-address"]').should(
      'contain.text',
      'Address is required'
    )
    cy.get('[data-cy="error-city"]').should('contain.text', 'City is required')
    cy.get('[data-cy="error-zip"]').should('contain.text', 'ZIP code is required')
    cy.demoShot('04-validation-errors')
  })

  it('rejects invalid ZIP codes', () => {
    cy.get('[data-cy="name-input"]').type('John Carter')
    cy.get('[data-cy="address-input"]').type('12 Oak Street')
    cy.get('[data-cy="city-input"]').type('Paris')
    cy.get('[data-cy="zip-input"]').type('abc')
    cy.get('[data-cy="submit-order"]').click()
    cy.get('[data-cy="error-zip"]').should(
      'contain.text',
      'ZIP code must be 4 to 6 digits'
    )
  })

  it('clears a field error as the user types', () => {
    cy.get('[data-cy="submit-order"]').click()
    cy.get('[data-cy="error-fullName"]').should('be.visible')
    cy.get('[data-cy="name-input"]').type('John')
    cy.get('[data-cy="error-fullName"]').should('not.exist')
  })

  it('blocks empty checkout when cart is empty', () => {
    cy.resetCart()
    cy.visit('/checkout')
    cy.get('[data-cy="empty-checkout"]').should('be.visible')
    cy.get('[data-cy="submit-order"]').should('not.exist')
  })
})
