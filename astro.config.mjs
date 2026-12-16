import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://coach-eight-iota.vercel.app',
  // /sxetika.html is served by Cloudflare Pages as /sxetika
  build: { format: 'file' },
});
