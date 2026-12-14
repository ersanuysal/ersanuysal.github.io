import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` once you have a domain (e.g. https://ersanuysal.com).
export default defineConfig({
  site: 'https://portfolio-aoe.pages.dev',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tr'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', tr: 'tr' } } }),
  ],
});
