/// <reference types="cypress" />

/**
 * 08 — Visual showcase
 * Demonstrates: viewport changes, multiple screenshots,
 * full-page captures suitable for the live demo and slides.
 */
describe('08 · Visual showcase', () => {
  const viewports = [
    { name: 'desktop', width: 1280, height: 800 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'mobile', width: 375, height: 667 }
  ]

  viewports.forEach(({ name, width, height }) => {
    it(`captures the catalog on ${name}`, () => {
      cy.viewport(width, height)
      cy.loginByApi()
      cy.visit('/products')
      cy.wait('@getProducts')
      cy.get('[data-cy="product-grid"]').should('be.visible')
      cy.screenshot(`08-catalog-${name}`, { capture: 'fullPage', overwrite: true })
    })
  })

  it('captures every key page in the journey', () => {
    cy.intercept('POST', '/api/orders', {
      statusCode: 201,
      body: { orderId: 'ORD-VIS-001' }
    }).as('createOrder')

    cy.visit('/login')
    cy.demoShot('08-page-login')

    cy.loginByApi()
    cy.visit('/products')
    cy.wait('@getProducts')
    cy.demoShot('08-page-products')

    cy.addProductByName('Whole Milk')
    cy.addProductByName('Croissant')
    cy.visit('/cart')
    cy.demoShot('08-page-cart')

    cy.get('[data-cy="checkout-button"]').click()
    cy.fixture('customer').then((c) => {
      cy.get('[data-cy="name-input"]').type(c.fullName)
      cy.get('[data-cy="address-input"]').type(c.address)
      cy.get('[data-cy="city-input"]').type(c.city)
      cy.get('[data-cy="zip-input"]').type(c.zip)
    })
    cy.demoShot('08-page-checkout-filled')

    cy.get('[data-cy="submit-order"]').click()
    cy.wait('@createOrder')
    cy.demoShot('08-page-confirmation')
  })
})
