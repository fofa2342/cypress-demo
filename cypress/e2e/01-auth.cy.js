/// <reference types="cypress" />

/**
 * 01 — Authentication
 * Demonstrates: form interaction, assertions, navigation, negative paths.
 */
describe('01 · Authentication', () => {
  beforeEach(() => {
    cy.visit('/login')
  })

  it('shows the login page with the demo hint', () => {
    cy.get('[data-cy="login-page"]').should('be.visible')
    cy.contains('demo@quickcart.com').should('be.visible')
    cy.demoShot('01-login-page')
  })

  it('rejects invalid credentials', () => {
    cy.get('[data-cy="email-input"]').type('wrong@quickcart.com')
    cy.get('[data-cy="password-input"]').type('bad-password')
    cy.get('[data-cy="login-button"]').click()

    cy.get('[data-cy="login-error"]')
      .should('be.visible')
      .and('contain.text', 'Invalid email or password')
    cy.url().should('include', '/login')
    cy.demoShot('01-login-error')
  })

  it('requires email and password before submitting', () => {
    cy.get('[data-cy="login-button"]').click()
    cy.get('[data-cy="login-error"]').should(
      'contain.text',
      'Email and password are required'
    )
  })

  it('logs in with valid credentials and redirects to products', () => {
    cy.get('[data-cy="email-input"]').type('demo@quickcart.com')
    cy.get('[data-cy="password-input"]').type('demo1234', { log: false })
    cy.get('[data-cy="login-button"]').click()

    cy.url().should('include', '/products')
    cy.get('[data-cy="user-email"]').should('contain.text', 'demo@quickcart.com')
    cy.get('[data-cy="logout-button"]').should('be.visible')
    cy.demoShot('01-login-success')
  })

  it('protects authenticated routes', () => {
    cy.visit('/cart')
    cy.url().should('include', '/login')
    cy.visit('/checkout')
    cy.url().should('include', '/login')
  })

  it('logs the user out', () => {
    cy.loginByApi()
    cy.visit('/products')
    cy.get('[data-cy="logout-button"]').click()
    cy.url().should('include', '/login')
    cy.get('[data-cy="logout-button"]').should('not.exist')
  })
})
