/// <reference types="cypress" />

/**
 * 03 — Cart management
 * Demonstrates: state persistence, dynamic computations, repeated actions.
 */
describe('03 · Cart management', () => {
  beforeEach(() => {
    cy.loginByApi()
    cy.resetCart()
    cy.visit('/products')
    cy.wait('@getProducts')
    cy.addProductByName('Whole Milk') // 2.99
    cy.addProductByName('Greek Yogurt') // 3.49
    cy.addProductByName('Greek Yogurt') // duplicate -> qty 2
    cy.get('[data-cy="nav-cart"]').click()
  })

  it('shows all unique items grouped with correct quantities', () => {
    cy.get('[data-cy="cart-item"]').should('have.length', 2)
    cy.contains('[data-cy="cart-item"]', 'Whole Milk')
      .find('[data-cy="cart-item-qty"]')
      .should('have.text', '1')
    cy.contains('[data-cy="cart-item"]', 'Greek Yogurt')
      .find('[data-cy="cart-item-qty"]')
      .should('have.text', '2')
    cy.demoShot('03-cart-loaded')
  })

  it('computes the correct total', () => {
    // 2.99 + 2 * 3.49 = 9.97
    cy.get('[data-cy="cart-total"]').should('have.text', '$9.97')
  })

  it('increments and decrements quantities', () => {
    cy.contains('[data-cy="cart-item"]', 'Whole Milk').within(() => {
      cy.get('[data-cy="qty-increment"]').click().click()
      cy.get('[data-cy="cart-item-qty"]').should('have.text', '3')
      cy.get('[data-cy="qty-decrement"]').click()
      cy.get('[data-cy="cart-item-qty"]').should('have.text', '2')
    })
    // 2 * 2.99 + 2 * 3.49 = 12.96
    cy.get('[data-cy="cart-total"]').should('have.text', '$12.96')
  })

  it('removes an item', () => {
    cy.contains('[data-cy="cart-item"]', 'Whole Milk')
      .find('[data-cy="remove-item"]')
      .click()
    cy.get('[data-cy="cart-item"]').should('have.length', 1)
  })

  it('clears the cart', () => {
    cy.get('[data-cy="clear-cart"]').click()
    cy.get('[data-cy="empty-cart"]').should('be.visible')
    cy.get('[data-cy="cart-badge"]').should('have.text', '0')
  })

  it('persists the cart across reloads', () => {
    cy.reload()
    cy.get('[data-cy="cart-item"]').should('have.length', 2)
    cy.get('[data-cy="cart-total"]').should('have.text', '$9.97')
  })
})
