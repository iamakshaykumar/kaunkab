import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { articleUrl, byPublishedDesc, getArticles } from '../lib/content';
import { eraTitle } from '../lib/eras';
import { langFromUrl, ui } from '../i18n';

/** Newest articles only: the full list is in the sitemap; a feed reader needs just the recent ones. */
const LIMIT = 100;

export async function GET(context: APIContext) {
  const lang = langFromUrl(context.url);
  const t = ui(lang);
  const articles = (await getArticles(lang)).sort(byPublishedDesc).slice(0, LIMIT);
  const self = new URL(lang === 'en' ? '/en/rss.xml' : '/rss.xml', context.site!).href;
  const built = articles.reduce((d, a) => {
    const x = a.data.updated ?? a.data.published;
    return x > d ? x : d;
  }, new Date(0));
  return rss({
    title: t.siteName,
    description: t.tagline,
    site: new URL(lang === 'en' ? '/en/' : '/', context.site!).href,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.description ?? a.data.saar,
      pubDate: a.data.published,
      link: articleUrl(a),
      categories: [eraTitle(a.data.era, lang)],
    })),
    customData: `<language>${lang}</language><lastBuildDate>${built.toUTCString()}</lastBuildDate><atom:link href="${self}" rel="self" type="application/rss+xml"/>`,
  });
}
