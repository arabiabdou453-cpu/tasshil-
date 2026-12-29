import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

const npm = fontProviders.npm({ remote: false });

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://tasshil.vercel.app',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => /\/(fr|ar)(\/|$)/.test(new URL(page).pathname),
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr', ar: 'ar' } },
    }),
  ],
  fonts: [
    {
      provider: npm,
      name: 'Poppins',
      cssVariable: '--font-poppins',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: npm,
      name: 'Caveat',
      cssVariable: '--font-caveat',
      weights: [600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['cursive'],
    },
    {
      provider: npm,
      name: 'Readex Pro',
      cssVariable: '--font-readex',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['arabic', 'latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: npm,
      name: 'Aref Ruqaa',
      cssVariable: '--font-ruqaa',
      weights: [700],
      styles: ['normal'],
      subsets: ['arabic', 'latin'],
      fallbacks: ['serif'],
    },
  ],
});
