// Sitemap of the indexable pages, Greek and English, with hreflang alternates.
import { site } from '../config';
import { routes } from '../i18n';

const keys = ['home', 'about', 'programs', 'stories', 'contact', 'privacy', 'terms'] as const;
const abs = (p: string) => new URL(p, site.url).href;

export function GET() {
  const urls = keys.flatMap((k) => {
    const r = routes[k];
    const alt = r.el !== r.en
      ? `<xhtml:link rel="alternate" hreflang="el" href="${abs(r.el)}"/><xhtml:link rel="alternate" hreflang="en" href="${abs(r.en)}"/>`
      : '';
    return [...new Set([r.el, r.en])].map((p) => `<url><loc>${abs(p)}</loc>${alt}</url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`;
  return new Response(xml, { headers: { 'content-type': 'application/xml' } });
}
