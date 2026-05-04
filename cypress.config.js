import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx}',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',
    screenshotsFolder: 'cypress/screenshots',
    videosFolder: 'cypress/videos',
    video: false,
    screenshotOnRunFailure: true,
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 6000,
    retries: { runMode: 1, openMode: 0 },
    setupNodeEvents(on, config) {
      // Hook for plugins/log tasks if needed later.
      on('task', {
        log(message) {
          // eslint-disable-next-line no-console
          console.log(message)
          return null
        }
      })
      return config
    }
  }
})
