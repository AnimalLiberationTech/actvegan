import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'dist/**', 'playwright-report', 'playwright-report/**', 'test-results', 'test-results/**']),
  // Node config files (vite, playwright, eslint itself) — use Node globals
  {
    files: ['vite.config.js', 'playwright.config.ts', 'eslint.config.js'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: { ...globals.node },
    },
  },
  {
    files: ['**/*.{js,jsx}'],
    ignores: ['vite.config.js', 'playwright.config.ts', 'eslint.config.js'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
])
