// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://stevestarik.com',
  integrations: [mdx()],
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
});
