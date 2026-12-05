// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

// @ts-check

import eslint from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import i18next from 'eslint-plugin-i18next';

export default defineConfig(
    eslint.configs.recommended,
    tseslint.configs.recommended,
    globalIgnores(["**/*.stories.tsx"]),
    {
        plugins: {
            i18next
        },

        languageOptions: {
            parserOptions: {
                tsconfigRootDir: import.meta.dirname,
                projectService: true,
            }
        },
        rules: {
            "@typescript-eslint/no-explicit-any": "off",
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": [
                "warn", // or "error"
                {
                    "argsIgnorePattern": "^_",
                    "varsIgnorePattern": "^_",
                    "caughtErrorsIgnorePattern": "^_"
                }
            ],
            "i18next/no-literal-string": "warn",
            "keyword-spacing": ["error", {
                "before": true,
                "after": true,
                "overrides": {
                    "if": { "after": false },
                    "for": { "after": false },
                    "while": { "after": false },
                    "switch": { "after": false },
                    "catch": { "after": false }
                }
            }],
            "brace-style": ["error", "1tbs", { "allowSingleLine": true }],
            "block-spacing": ["error", "always"],
            "comma-spacing": ["error", { "before": false, "after": true }],
            "computed-property-spacing": ["error", "never"],
            "array-bracket-spacing": ["error", "never"],
            "semi": ["error", "always"],
            "space-unary-ops": ["error", { "words": true, "nonwords": false }],
            "arrow-spacing": ["error", { "before": true, "after": true }],
            "no-multi-spaces": "error",
            "no-trailing-spaces": "error",
            "no-multiple-empty-lines": ["error", { "max": 1, "maxEOF": 1 }],
            "eol-last": ["error", "always"]
        }
    }
);
