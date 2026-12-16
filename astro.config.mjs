import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://example.gr', // [ΣΥΜΠΛΗΡΩΣΤΕ] το domain του site
  // /sxetika.html is served by Cloudflare Pages as /sxetika
  build: { format: 'file' },
});
