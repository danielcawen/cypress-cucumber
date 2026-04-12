const { defineConfig } = require("cypress");
const envFile = process.env.ENV_FILE || '.env.local';
require('dotenv').config({ path: envFile });
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");

module.exports = defineConfig({
    e2e: {
        specPattern: "e2e/features/**/*.feature",
        async setupNodeEvents(on, config) {
            await addCucumberPreprocessorPlugin(on, config);
            on("file:preprocessor", createBundler({
                plugins: [createEsbuildPlugin(config)]
            }));

            config.env.BASE_URL = process.env.BASE_URL;

            on('task', {
                getEnvs(keys) {
                    if (!Array.isArray(keys)) keys = [keys];
                    return keys.reduce((acc, key) => {
                        acc[key] = process.env[key];
                        return acc;
                    }, {});
                }
            });

            return config;
        },
        // supportFile: "support/e2e.js", // TODO: implement
        supportFile: false,
    },
});