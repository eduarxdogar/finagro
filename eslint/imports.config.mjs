import importPlugin from "eslint-plugin-import";

/**
 * ESLint Imports Configuration
 * @type {import('eslint').Linter.Config[]}
 */
export const importsConfig = [
  {
    ...importPlugin.flatConfigs.recommended,
    ...importPlugin.flatConfigs.typescript,
    plugins: { import: importPlugin },
    rules: {
      ...importPlugin.flatConfigs.recommended.rules,
      ...importPlugin.flatConfigs.typescript.rules,
    },
  },
];
