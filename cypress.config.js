const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5174', // eller 5173 om det är den
    supportFile: false,

    setupNodeEvents(on, config) {
      on('task', {
        resetDb() {
          require('child_process').execSync('node ./scripts/resetDb.mjs', {
            stdio: 'inherit',
          })
          return null
        },
      })
    },
  },
})
