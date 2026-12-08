// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// URLs from the original site that change. Astro writes a redirect page for each in the static
// build; public/_redirects carries the same rules as real 301s for Netlify / Cloudflare Pages.
const redirects = {
  '/services/mold-damage-restoration': '/services/mold-remediation',
  '/services/tree-services': '/services/storm-damage-restoration',
  '/services/other-service-restoration': '/services/residential-restoration',
};

export default defineConfig({
  site: 'https://ndbrestoration.com',
  // The original site used URLs without a trailing slash; keep them.
  trailingSlash: 'never',
  build: { format: 'file' },
  redirects,
  // English only for now. To add Spanish: add 'es' here, move pages under src/pages/es/,
  // and translate src/data/*.ts; layouts and components already read lang from the locale.
  i18n: { defaultLocale: 'en', locales: ['en'] },
  integrations: [
    sitemap({
      filter: (page) => !Object.keys(redirects).some((r) => page.endsWith(r)) && !page.includes('/404'),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
