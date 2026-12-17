/** JSON feeds read by the KaunKab Android app (/data/lekh.json and /data/lekh/<slug>.json). */
import { articleUrl, slugOf, type Article } from './content';
import { formatKab } from './dates';
import { eraLabel } from './eras';
import { findImage } from './images';
import type { Lang } from '../i18n';

export interface FeedItem {
  slug: string;
  title: string;
  saar: string;
  era: string;
  eraLabel: string;
  year: number;
  kab: string;
  month?: number;
  day?: number;
  img?: string;
}

export interface FeedArticle extends FeedItem {
  url: string;
  html: string;
  kaun: string[];
  kahan: string[];
  didYouKnow: string[];
  sources: { title: string; url?: string }[];
  imageAlt?: string;
  imageCredit?: string;
}

export function feedItem(a: Article, lang: Lang): FeedItem {
  const slug = slugOf(a);
  const d = a.data;
  return {
    slug,
    title: d.title,
    saar: d.saar,
    era: d.era,
    eraLabel: eraLabel(d.era, lang),
    year: d.kab.start,
    kab: formatKab(d.kab, lang),
    month: d.kab.month,
    day: d.kab.day,
    img: findImage(`lekh/${slug}-sm`) ?? findImage(`lekh/${slug}`),
  };
}

export function feedArticle(a: Article, lang: Lang): FeedArticle {
  const d = a.data;
  const slug = slugOf(a);
  return {
    ...feedItem(a, lang),
    img: findImage(`lekh/${slug}-md`) ?? findImage(`lekh/${slug}`) ?? findImage(`lekh/${slug}-sm`),
    url: `https://kaunkab.com${articleUrl(a)}`,
    html: a.rendered?.html ?? '',
    kaun: d.kaun ?? [],
    kahan: d.kahan ?? [],
    didYouKnow: d.didYouKnow ?? [],
    sources: d.sources,
    imageAlt: d.image?.alt,
    imageCredit: d.image?.credit,
  };
}

export const json = (body: unknown) =>
  new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json' } });
