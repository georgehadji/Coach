import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sakellaris-coaching.gr', // demo domain: αλλάξτε το στο πραγματικό
  // /sxetika.html is served by Cloudflare Pages as /sxetika
  build: { format: 'file' },
});
