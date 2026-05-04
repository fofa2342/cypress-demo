// Custom commands keep specs short and demo-friendly.

/**
 * Programmatic login. Skips UI for tests that are not about login.
 */
Cypress.Commands.add('loginByApi', (email = 'demo@quickcart.com') => {
  cy.window().then((win) => {
    win.localStorage.setItem(
      'quickcart.auth',
      JSON.stringify({ email, name: 'Demo User' })
    )
  })
})

/**
 * UI login flow. Useful when explicitly demoing login.
 */
Cypress.Commands.add(
  'loginByUi',
  (email = 'demo@quickcart.com', password = 'demo1234') => {
    cy.visit('/login')
    cy.get('[data-cy="email-input"]').clear().type(email)
    cy.get('[data-cy="password-input"]').clear().type(password, { log: false })
    cy.get('[data-cy="login-button"]').click()
    cy.url().should('include', '/products')
  }
)

/**
 * Reset cart state by clearing localStorage. Run before tests that need a clean cart.
 */
Cypress.Commands.add('resetCart', () => {
  cy.window().then((win) => {
    win.localStorage.removeItem('quickcart.cart')
  })
})

/**
 * Add a product to the cart by visible name on the products page.
 */
Cypress.Commands.add('addProductByName', (name) => {
  cy.contains('[data-cy="product-card"]', name)
    .find('[data-cy="add-to-cart"]')
    .click()
})

/**
 * Take a labeled screenshot for the live demo.
 */
Cypress.Commands.add('demoShot', (label) => {
  cy.screenshot(label, { capture: 'viewport', overwrite: true })
})
