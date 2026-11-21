import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://motuplay.com',
  integrations: [react(), tailwind()],
  compressHTML: true,
  output: 'static'
});
