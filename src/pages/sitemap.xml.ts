// Built from the locale files, like the pages: a new language lands here on its own.
import type { APIRoute } from 'astro';
import { localeUrl, locales } from '../i18n/utils';

export const GET: APIRoute = () => {
  const urls = locales.map((locale) => `  <url><loc>${localeUrl(locale)}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
