import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

/** Impide que una capa importe de las capas (o librerías) indicadas. */
const forbidImports = (layer, forbiddenLayers, forbiddenPackages = []) => ({
  files: [`src/${layer}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: [
          {
            group: [...forbiddenLayers.map((name) => `**/${name}/**`), ...forbiddenPackages],
            message: `La capa "${layer}" no puede depender de este módulo (ver README, Arquitectura).`,
          },
        ],
      },
    ],
  },
})

const UI_PACKAGES = ['react', 'react-dom', 'react-router']

export default defineConfig([
  globalIgnores(['dist', 'coverage', 'test-results', 'playwright-report']),
  {
    files: ['**/*.{js,ts,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    languageOptions: { globals: globals.browser },
  },
  forbidImports('domain', ['application', 'infrastructure', 'ui'], UI_PACKAGES),
  forbidImports('application', ['infrastructure', 'ui'], UI_PACKAGES),
  forbidImports('infrastructure', ['application', 'ui'], UI_PACKAGES),
  forbidImports('ui', ['infrastructure']),
])
