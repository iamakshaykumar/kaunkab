import type { APIRoute } from 'astro';
import { getArticles } from '../../lib/content';
import { storyPool } from '../../lib/storyPool';
import { json } from '../../lib/appFeed';
import { langFromUrl } from '../../i18n';

/** The "आज की कहानी" pool; see pickStory() in src/lib/daily.ts. */
export const GET: APIRoute = async ({ url }) => {
  const lang = langFromUrl(url);
  return json(storyPool(await getArticles(lang), lang));
};
