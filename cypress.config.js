const { defineConfig } = require("cypress");
const envFile = process.env.ENV_FILE || '.env.local';
require('dotenv').config({ path: envFile });
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
    // TODO: investigate another way, this is due to the new cypress version
    // Cypress.env() is deprecated and will be removed
    // From cypress docs:
    // Sensitive values — accessed via cy.env(['KEY']) (async, not exposed to browser)
    env: {
        VALID_USERNAME: process.env.VALID_USERNAME,
        VALID_PASSWORD: process.env.VALID_PASSWORD,
    },
    // From cypress docs:
    // Public values — accessed via Cypress.expose('KEY') (synchronous, safe to expose)
    expose: {
        BASE_URL: process.env.BASE_URL,
    },
    e2e: {
        specPattern: "e2e/features/**/*.feature",
        async setupNodeEvents(on, config) {
            await addCucumberPreprocessorPlugin(on, config);
            on("file:preprocessor", createBundler({
                plugins: [createEsbuildPlugin(config)]
            }));

            return config;
        },
        // supportFile: "support/e2e.js", // TODO: implement
        supportFile: false,
    },
});