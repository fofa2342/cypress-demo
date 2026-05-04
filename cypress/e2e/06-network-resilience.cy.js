/// <reference types="cypress" />

/**
 * 06 — Network resilience
 * Demonstrates: forced failures, slow responses, retry messaging,
 * and how Cypress controls backend behavior to test edge cases.
 */
describe('06 · Network resilience', () => {
  beforeEach(() => {
    cy.loginByApi()
    cy.resetCart()
    cy.visit('/products')
    cy.wait('@getProducts')
    cy.addProductByName('Coffee Beans')
    cy.visit('/checkout')
    cy.get('[data-cy="name-input"]').type('John Carter')
    cy.get('[data-cy="address-input"]').type('12 Oak Street')
    cy.get('[data-cy="city-input"]').type('Paris')
    cy.get('[data-cy="zip-input"]').type('75001')
  })

  it('shows a server error when the API returns 500', () => {
    cy.intercept('POST', '/api/orders', {
      statusCode: 500,
      body: { message: 'Payment processor unavailable' }
    }).as('failedOrder')

    cy.get('[data-cy="submit-order"]').click()
    cy.wait('@failedOrder')

    cy.get('[data-cy="server-error"]')
      .should('be.visible')
      .and('contain.text', 'Payment processor unavailable')
    cy.url().should('include', '/checkout')
    cy.demoShot('06-server-error')
  })

  it('handles a slow API and disables the submit button while pending', () => {
    cy.intercept('POST', '/api/orders', (req) => {
      req.on('response', (res) => {
        res.setDelay(1500)
      })
      req.reply({ statusCode: 201, body: { orderId: 'ORD-SLOW-001' } })
    }).as('slowOrder')

    cy.get('[data-cy="submit-order"]').click()
    cy.get('[data-cy="submit-order"]').should('be.disabled')
    cy.get('[data-cy="submit-order"]').should('contain.text', 'Placing order…')

    cy.wait('@slowOrder')
    cy.url().should('include', '/confirmation')
    cy.get('[data-cy="order-id"]').should('have.text', 'ORD-SLOW-001')
  })

  it('recovers after a failed attempt by retrying with a stubbed success', () => {
    cy.intercept('POST', '/api/orders', {
      statusCode: 500,
      body: { message: 'Temporary failure' }
    }).as('orderFail')

    cy.get('[data-cy="submit-order"]').click()
    cy.wait('@orderFail')
    cy.get('[data-cy="server-error"]').should('be.visible')

    // Retry with a successful response
    cy.intercept('POST', '/api/orders', {
      statusCode: 201,
      body: { orderId: 'ORD-RETRY-001' }
    }).as('orderOk')

    cy.get('[data-cy="submit-order"]').click()
    cy.wait('@orderOk')
    cy.url().should('include', '/confirmation')
    cy.get('[data-cy="order-id"]').should('have.text', 'ORD-RETRY-001')
  })
})
