import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import globals from "globals";
import jsConfigs from "@eslint/js";
import { configs as tsLintConfigs } from "typescript-eslint";
import jsxA11y from "eslint-plugin-jsx-a11y";

/**
 * @type {Array<import("eslint").Linter.Config>}
 */
export const generalRules = [
  // Configuraciones base Next.js y TypeScript
  jsConfigs.configs.recommended,
  {
    plugins: { "jsx-a11y": jsxA11y },
    rules: jsxA11y.configs.recommended.rules,
  },
  ...tsLintConfigs.recommended,
  // General settings
  {
    rules: {
      "padding-line-between-statements": [
        "warn",
        { blankLine: "always", prev: "*", next: ["return", "export"] },
        { blankLine: "always", prev: ["const", "let", "var"], next: "*" },
        { blankLine: "any", prev: ["const", "let", "var"], next: ["const", "let", "var"] },
      ],
      "no-console": ["warn", { allow: ["error"] }],
      eqeqeq: ["error", "always"],
      "no-debugger": "error",
      "react/react-in-jsx-scope": "off", // Next.js does not require React to be in scope
      "@next/next/no-html-link-for-pages": "off", // Disable in favor of custom link component
    },
  },
  // typescript settings
  {
    rules: {
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/no-empty-function": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-inferrable-types": "off",
      "@typescript-eslint/no-namespace": "off",
      "@typescript-eslint/no-non-null-assertion": "off",
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          args: "after-used",
          argsIgnorePattern: "^_.*?$",
          caughtErrorsIgnorePattern: "^_.*?$",
        },
      ],
    },
  },
  // Prettier settings
  eslintPluginPrettierRecommended,
  { rules: { "prettier/prettier": "warn" } }, // Show prettier issues as warnings
  // Configuración global de entorno
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.serviceworker,
        ...globals.node,
      },
    },
  },
];
