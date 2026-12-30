import type { APIRoute } from 'astro';
import { attractions } from '../data/attractions';
import { locales, localizedPath, localeMeta } from '../i18n';
import { site } from '../data/site';
import { travelMapPath } from '../data/travel-map';

export const GET: APIRoute = () => {
  const pages = ['/', ...attractions.map(place => `/guides/${place.slug}/`), '/guides/fukuyama-bonnet-buses/', travelMapPath];
  const urls = pages.flatMap(path => {
    const variants = locales.map(locale => ({
      lang: localeMeta[locale].htmlLang,
      url: site.domain + localizedPath(path, locale),
    }));
    const alternatives = [...variants, { lang: 'x-default', url: site.domain + path }];
    return variants.map(({ url }) => `<url><loc>${url}</loc>${alternatives.map(
      alternate => `<xhtml:link rel="alternate" hreflang="${alternate.lang}" href="${alternate.url}"/>`,
    ).join('')}</url>`);
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
