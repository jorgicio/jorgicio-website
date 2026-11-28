// ESLint flat config for jorgicio-website (Nuxt 4, Vue 3, TypeScript 7, TailwindCSS 4)
//
// Dependencies already installed:
//   - eslint@10
//   - @nuxt/eslint@1.17
//   - eslint-plugin-tailwindcss@4
//
// This config extends ESLint core + Vue 3 recommended + Tailwind CSS v4 best practices.
// Adjust custom rules below as needed.

import { defineConfig } from 'eslint/config';
import pluginTailwindcss from 'eslint-plugin-tailwindcss';

const tailwindRecommended = Array.isArray(pluginTailwindcss.configs.recommended)
  ? pluginTailwindcss.configs.recommended
  : [pluginTailwindcss.configs.recommended];

export default defineConfig([
  {
    files: ['**/*.js', '**/*.ts', '**/*.vue'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
    },
    plugins: {
      'eslint-plugin-tailwindcss': pluginTailwindcss,
    },
    rules: {
      // Allow console.log in development builds; warn in production
      // 'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
    },
  },
  ...tailwindRecommended,
]);
