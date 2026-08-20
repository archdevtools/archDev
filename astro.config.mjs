import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
//import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://archdevtools.dev',
  integrations: [
    tailwind({ applyBaseStyles: false })
   // , sitemap()
  ]
});
