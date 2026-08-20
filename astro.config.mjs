import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
//import sitemap from '@astrojs/sitemap';
import googleAnalytics from '@astrojs/google-analytics';

export default defineConfig({
  site: 'https://archdevtools.dev',
  integrations: [
    tailwind({ applyBaseStyles: false }),
   //  sitemap(),
   googleAnalytics({
      id: 'G-HHN29C1NP6',
    }),
  ]
});
