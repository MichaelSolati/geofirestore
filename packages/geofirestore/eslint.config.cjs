const gts = require('gts');
const simpleImportSort = require('eslint-plugin-simple-import-sort');

module.exports = [
  {
    ignores: [
      'build/',
      'dist/',
      'coverage/',
      '**/node_modules/',
      'docs/',
      'vite.config.ts',
    ],
  },
  ...gts,
  {
    plugins: {'simple-import-sort': simpleImportSort},
    rules: {
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-namespace': 'off',
    },
  },
  {
    files: ['postinstall.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        console: 'readonly',
        require: 'readonly',
      },
    },
  },
];
