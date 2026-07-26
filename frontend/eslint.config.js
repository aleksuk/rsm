import js from "@eslint/js";
import tsParser from "@typescript-eslint/parser";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import importPlugin from "eslint-plugin-import";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist", "src/app/routeTree.gen.ts"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      parser: tsParser,
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  {
    ignores: ["*.mjs", "*.cjs", "eslint.config.js", "vite.config.ts"],
    languageOptions: {
      parser: tsParser,
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      "import/resolver": {
        typescript: {
          project: "./tsconfig.json",
        },
      },
    },
    extends: [importPlugin.flatConfigs.recommended],
    rules: {
      "import/no-default-export": "error",
      "import/no-duplicates": [
        "error",
        {
          "prefer-inline": true,
        },
      ],
      "import/no-cycle": "error",
      // Enforces the layering described in CLAUDE.md: shared -> features -> app,
      // and no feature reaching into another feature's internals.
      "import/no-restricted-paths": [
        "error",
        {
          zones: [
            { target: "./src/features/auth", from: "./src/features", except: ["./auth"] },
            {
              target: "./src/features/dashboard",
              from: "./src/features",
              except: ["./dashboard"],
            },
            { target: "./src/features", from: "./src/app" },
            {
              target: [
                "./src/components",
                "./src/config",
                "./src/hooks",
                "./src/lib",
                "./src/types",
                "./src/utils",
              ],
              from: ["./src/features", "./src/app"],
            },
          ],
        },
      ],
    },
  },
  {
    // TanStack Router route files expose their component via a `Route` constant
    // rather than a direct export; HMR is handled by the router plugin, so the
    // react-refresh fast-refresh rule doesn't apply here.
    files: ["src/app/routes/**/*.{ts,tsx}"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
]);
