import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["**/*.js", "**/*.cjs"],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    files: ["cypress/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.mocha,
        Cypress: "readonly",
        cy: "readonly",
      },
    },
  },
  {
    files: ["test/**/*.cjs"],
    languageOptions: {
      globals: globals.jest,
    },
  },
];
