import eslint from '@eslint/js';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default [
  {
    ignores: [
      '.astro/**',
      '.lighthouseci/**',
      'dist/**',
      'node_modules/**',
      'playwright-report/**',
      'test-results/**',
      'tests/screenshots/**',
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    files: ['lighthouserc.cjs'],
    languageOptions: {
      globals: { module: 'readonly' },
    },
  },
];
