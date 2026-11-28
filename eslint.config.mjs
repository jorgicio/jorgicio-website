import { createRequire } from 'node:module';
import { defineConfig } from 'eslint/config';
import pluginTailwindcss from 'eslint-plugin-tailwindcss';

const require = createRequire(import.meta.url);

let tsEslint = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  tsEslint = require('typescript-eslint');
} catch (err) {
  console.warn('[eslint.config] typescript-eslint not loaded:', err?.message ?? err);
}

const tailwindRecommended = Array.isArray(pluginTailwindcss.configs.recommended)
  ? pluginTailwindcss.configs.recommended
  : [pluginTailwindcss.configs.recommended];

const configs = [
  {
    files: ['**/*.js', '**/*.vue'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
    },
    plugins: {
      'eslint-plugin-tailwindcss': pluginTailwindcss,
    },
    rules: {},
  },
  ...(tsEslint ? [tsEslint.configs.recommended] : []),
  ...tailwindRecommended,
];

export default defineConfig(configs);
