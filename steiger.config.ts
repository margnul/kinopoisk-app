import { defineConfig } from 'steiger';
import fsd from '@feature-sliced/steiger-plugin';

export default defineConfig([
  ...fsd.configs.recommended,
  {
    rules: {
      'fsd/insignificant-slice': 'warn',
    },
  },
  {
    files: ['./src/shared/assets/**'],
    rules: {
      'fsd/segments-by-purpose': 'off',
    },
  },
  {
    ignores: ['./src/shared/api/generated/**'],
  },
]);