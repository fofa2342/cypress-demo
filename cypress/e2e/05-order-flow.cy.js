/// <reference types="cypress" />

/**
 * 05 — Order flow (happy path)
 * The headline scenario for the demo: full customer journey end to end.
 * Demonstrates: navigation, network interception, request payload assertions,
 * fixtures, and screenshots at every key step.
 */
describe('05 · Order flow (happy path)', () => {
  beforeEach(() => {
    cy.loginByApi()
    cy.resetCart()
  })

  it('completes the full purchase journey from catalog to confirmation', () => {
    cy.fixture('customer').then((customer) => {
      cy.intercept('POST', '/api/orders', (req) => {
        // Validate the payload the frontend sends.
        expect(req.body.customer.fullName).to.eq(customer.fullName)
        expect(req.body.items).to.have.length(2)
        expect(req.body.total).to.be.greaterThan(0)
        req.reply({
          statusCode: 201,
          body: { orderId: 'ORD-DEMO-001', status: 'confirmed' }
        })
      }).as('createOrder')

      cy.visit('/products')
      cy.wait('@getProducts')
      cy.demoShot('05a-catalog')

      cy.get('[data-cy="category-filter"]').select('Dairy')
      cy.get('[data-cy="search-input"]').type('milk')
      cy.get('[data-cy="product-card"]').should('have.length', 1)

      cy.addProductByName('Whole Milk')
      cy.get('[data-cy="search-input"]').clear()
      cy.addProductByName('Greek Yogurt')
      cy.get('[data-cy="cart-badge"]').should('have.text', '2')
      cy.demoShot('05b-cart-badge')

      cy.get('[data-cy="nav-cart"]').click()
      cy.get('[data-cy="cart-item"]').should('have.length', 2)
      cy.get('[data-cy="cart-total"]').should('have.text', '$6.48')

      cy.get('[data-cy="checkout-button"]').click()
      cy.url().should('include', '/checkout')
      cy.demoShot('05c-checkout-form')

      cy.get('[data-cy="address-input"]').type(customer.address)
      cy.get('[data-cy="city-input"]').type(customer.city)
      cy.get('[data-cy="zip-input"]').type(customer.zip)
      cy.get('[data-cy="payment-method"]').select(customer.paymentMethod)

      cy.get('[data-cy="submit-order"]').click()
      cy.wait('@createOrder').its('response.statusCode').should('eq', 201)

      cy.url().should('include', '/confirmation')
      cy.get('[data-cy="success-message"]').should(
        'contain.text',
        'Order placed successfully'
      )
      cy.get('[data-cy="order-id"]').should('have.text', 'ORD-DEMO-001')
      cy.get('[data-cy="order-total"]').should('have.text', '$6.48')

      cy.get('[data-cy="cart-badge"]').should('have.text', '0')
      cy.demoShot('05d-confirmation')
    })
  })

  it('lets the user continue shopping after a successful order', () => {
    cy.intercept('POST', '/api/orders', {
      statusCode: 201,
      body: { orderId: 'ORD-DEMO-002' }
    }).as('createOrder')

    cy.visit('/products')
    cy.wait('@getProducts')
    cy.addProductByName('Bananas')
    cy.visit('/checkout')
    cy.get('[data-cy="name-input"]').type('Jane Doe')
    cy.get('[data-cy="address-input"]').type('1 Demo Way')
    cy.get('[data-cy="city-input"]').type('Lyon')
    cy.get('[data-cy="zip-input"]').type('69000')
    cy.get('[data-cy="submit-order"]').click()
    cy.wait('@createOrder')

    cy.get('[data-cy="continue-shopping"]').click()
    cy.url().should('include', '/products')
    cy.get('[data-cy="cart-badge"]').should('have.text', '0')
  })
})
