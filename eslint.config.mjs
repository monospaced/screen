import js from "@eslint/js";
import setRules from "@monospaced/set-config/eslint/rules";
import globals from "globals";

export default [
  { ignores: ["dist/**"] },

  // Base recommended rules for all source.
  js.configs.recommended,

  // Browser app (ESM).
  {
    files: ["src/main.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.browser,
    },
  },

  // Shared UMD core — browser today, requireable from Node if ever needed.
  {
    files: ["shared/screen-core.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: { ...globals.browser, ...globals.node },
    },
  },

  // Config / tooling files (Node ESM).
  {
    files: ["*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.node,
    },
  },

  // Set's own conventions (import/export sorting, the Baseline rule) layered
  // on top. Baseline is off for the root config files, which run under Node.
  ...setRules,
  {
    files: ["*.config.mjs"],
    rules: { "baseline-js/use-baseline": "off" },
  },
];
