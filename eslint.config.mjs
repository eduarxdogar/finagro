// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import { generalRules } from "./config/eslint/general.config.mjs";
import { importsConfig } from "./config/eslint/imports.config.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // Ignorar carpetas
  { ignores: ["node_modules", ".next", ".idea", "out", "build/**", "next-env.d.ts", "coverage"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"), // Reglas generales
  ...generalRules,
  ...importsConfig,
  ...storybook.configs["flat/recommended"],
];

export default eslintConfig;
