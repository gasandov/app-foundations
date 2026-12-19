// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'uniwind-types.d.ts'],
  },
  {
    rules: {
      // One import statement per module (merge `import { a }` and `import { b }`).
      'import/no-duplicates': ['error', { 'prefer-inline': true }],
      // Component props must be read-only (`Readonly<Props>` or `readonly` fields).
      'react/prefer-read-only-props': 'error',
      // Write `{ bold }`, not `{ bold: bold }`.
      'object-shorthand': ['error', 'always'],
      // No two switch cases with the same test.
      'no-duplicate-case': 'error',
    },
  },
]);
