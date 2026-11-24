/**
 * ==============================================================================
 *  Science Scientist: ESLint flat config (ESLint 10 + typescript-eslint 8)
 *
 *  Layers, in order:
 *    1. Global ignores
 *    2. ESLint recommended rules
 *    3. typescript-eslint strict + stylistic rules, powered by type information
 *    4. Environment globals (browser for app code, Node for configs and tests)
 *    5. Prettier compatibility (turns off rules that conflict with formatting)
 *    6. Project rules: security hardening + code quality
 *    7. Type-aware rules disabled for plain JS files (like this one)
 * ==============================================================================
 */

import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  // ---------------------------------------------------------------------------
  // 1. Global ignores (node_modules is ignored by default)
  // ---------------------------------------------------------------------------
  globalIgnores(['dist/', 'coverage/', 'public/']),

  {
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
      reportUnusedInlineConfigs: 'error',
    },
  },

  // ---------------------------------------------------------------------------
  // 2 & 3. Recommended + strict type-checked TypeScript rules
  // ---------------------------------------------------------------------------
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,

  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // ---------------------------------------------------------------------------
  // 4. Environment globals
  // ---------------------------------------------------------------------------
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },
  {
    files: ['*.config.js', '*.config.ts', 'tests/**/*.ts'],
    languageOptions: {
      globals: { ...globals.node },
    },
  },

  // ---------------------------------------------------------------------------
  // 5. Prettier owns formatting: disable conflicting stylistic rules
  // ---------------------------------------------------------------------------
  eslintConfigPrettier,

  // ---------------------------------------------------------------------------
  // 6a. Security hardening + code quality (all files)
  // ---------------------------------------------------------------------------
  {
    rules: {
      // --- Code execution from strings: never allowed ---
      'no-eval': 'error',
      'no-new-func': 'error',
      'no-script-url': 'error',
      'no-proto': 'error',
      'no-caller': 'error',
      'no-extend-native': 'error',

      // --- HTML injection sinks: all DOM is built with safe APIs instead ---
      'no-restricted-properties': [
        'error',
        {
          property: 'innerHTML',
          message: 'XSS risk. Build DOM with createElement/textContent or use replaceChildren().',
        },
        {
          property: 'outerHTML',
          message: 'XSS risk. Build DOM with createElement/textContent.',
        },
        {
          property: 'insertAdjacentHTML',
          message: 'XSS risk. Use insertAdjacentElement or append() with real nodes.',
        },
        {
          object: 'document',
          property: 'write',
          message: 'document.write is unsafe and blocks rendering.',
        },
        {
          object: 'document',
          property: 'writeln',
          message: 'document.writeln is unsafe and blocks rendering.',
        },
      ],

      // --- Code quality ---
      eqeqeq: ['error', 'always'],
      curly: ['error', 'all'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-var': 'error',
      'prefer-const': 'error',
      'object-shorthand': ['error', 'always'],
    },
  },

  // ---------------------------------------------------------------------------
  // 6b. TypeScript-specific project rules
  // ---------------------------------------------------------------------------
  {
    files: ['**/*.ts'],
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'separate-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': [
        'error',
        { considerDefaultExhaustiveForUnions: true },
      ],
      // Numbers in template strings are safe and very common in this project
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
    },
  },

  // ---------------------------------------------------------------------------
  // 7. Plain JavaScript files (this config) have no type information
  // ---------------------------------------------------------------------------
  {
    files: ['**/*.js'],
    extends: [tseslint.configs.disableTypeChecked],
  },
]);