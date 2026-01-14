const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173', 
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
