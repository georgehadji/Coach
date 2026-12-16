import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://coach-eight-iota.vercel.app',
  // /sxetika.html is served as /sxetika
  build: { format: 'file' },
  security: {
    // Astro hashes every script and style it emits into a <meta> CSP on each page.
    // Cal.com is allowed only for the booking embed on the contact page (off while site.demo is true).
    csp: {
      algorithm: 'SHA-384',
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://*.cal.com",
        'frame-src https://*.cal.com',
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "manifest-src 'self'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: { resources: ["'self'", 'https://app.cal.com'] },
      styleDirective: { resources: ["'self'"] },
    },
  },
});
