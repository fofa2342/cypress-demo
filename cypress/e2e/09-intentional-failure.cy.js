/// <reference types="cypress" />

/**
 * 09 — Intentional failure (DEMO ONLY)
 *
 * This spec is designed to FAIL on purpose during the live demo.
 * Use it to showcase Cypress's failure experience:
 *   - the time-travel debugger (hover any prior command to see DOM state)
 *   - the diff between expected and actual values in the assertion error
 *   - the automatic screenshot saved on failure
 *   - the readable error message pointing at the exact line
 *
 * After the demo moment, you can either fix the assertion live (great teaching
 * moment about how fast the feedback loop is) or skip the spec by changing
 * `describe(...)` to `describe.skip(...)`.
 */
describe('09 · Intentional failure (demo only)', () => {
  beforeEach(() => {
    cy.loginByApi()
    cy.resetCart()
  })

  it('FAILS ON PURPOSE: expects the wrong order total at confirmation', () => {
    cy.intercept('POST', '/api/orders', {
      statusCode: 201,
      body: { orderId: 'ORD-DEMO-FAIL' }
    }).as('createOrder')

    cy.visit('/products')
    cy.wait('@getProducts')

    // Add one Whole Milk @ $2.99 and one Croissant @ $1.80
    // Real total should be $4.79
    cy.addProductByName('Whole Milk')
    cy.addProductByName('Croissant')

    cy.get('[data-cy="nav-cart"]').click()
    cy.get('[data-cy="checkout-button"]').click()

    cy.get('[data-cy="name-input"]').type('John Carter')
    cy.get('[data-cy="address-input"]').type('12 Oak Street')
    cy.get('[data-cy="city-input"]').type('Paris')
    cy.get('[data-cy="zip-input"]').type('75001')
    cy.get('[data-cy="submit-order"]').click()

    cy.wait('@createOrder')
    cy.url().should('include', '/confirmation')

    // 👇 INTENTIONAL FAILURE
    // The real total is $4.79, but we assert the wrong amount on purpose
    // so the demo audience can see Cypress's failure UX.
    cy.get('[data-cy="order-total"]').should('have.text', '$99.99')
  })
})
