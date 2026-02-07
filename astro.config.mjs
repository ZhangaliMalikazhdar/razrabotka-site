import { defineConfig } from 'astro/config';

export default defineConfig({
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru', 'kz'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  output: 'static',
});
