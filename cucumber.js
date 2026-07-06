module.exports = {
  default: {
    requireModule: ["ts-node/register"],
    require: [
      "src/step-definitions/**/*.ts",
      "src/hooks/**/*.ts"
    ],
    format: [
      "progress",
      "allure-cucumberjs/reporter"
    ],
    formatOptions: {
      resultsDir: "reports/allure-results"
    },
    paths: [
      "src/features/**/*.feature"
    ]
  }
};