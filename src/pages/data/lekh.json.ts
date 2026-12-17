import type { APIRoute } from 'astro';
import { getArticles } from '../../lib/content';
import { feedItem, json } from '../../lib/appFeed';
import { langFromUrl } from '../../i18n';

export const GET: APIRoute = async ({ url }) => {
  const lang = langFromUrl(url);
  return json((await getArticles(lang)).map((a) => feedItem(a, lang)));
};
