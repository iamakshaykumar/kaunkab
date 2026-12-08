/**
 * Video lessons from the two YouTube playlists (ancient + medieval).
 * The raw list lives in videos.json; refresh it with `node scripts/sync-videos.mjs`.
 * Each video is tied to the article it was made from, which supplies the
 * title in the page language, the summary, the date and the image.
 */
import raw from './videos.json';
import { articleUrl, slugOf, type Article } from './content';
import { formatYear } from './dates';
import { findImage } from './images';
import type { Era } from './eras';
import type { Lang } from '../i18n';

export type Reel = 'prachin' | 'madhyakaal';
export const REELS: Reel[] = ['prachin', 'madhyakaal'];

interface RawVideo {
  id: string;
  title: string;
  duration: number;
  article?: string;
}
const data = raw as Record<Reel, { playlist: string; videos: RawVideo[] }>;

export interface Video {
  id: string;
  reel: Reel;
  title: string;
  saar: string;
  sec: number;
  year: number;
  yearLabel: string;
  /** heading of the time band this video sits in, e.g. "6वीं सदी ई.पू." */
  band: string;
  href?: string;
  img?: string;
}

export const playlistUrl = (reel: Reel) => `https://www.youtube.com/playlist?list=${data[reel].playlist}`;

function band(y: number, lang: Lang): string {
  if (y < -1000) return lang === 'en' ? 'Before 1000 BCE' : '1000 ई.पू. से पहले';
  const c = y < 0 ? Math.ceil(-y / 100) : Math.floor((y - 1) / 100) + 1;
  if (lang === 'en') {
    const sfx = c % 100 >= 11 && c % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[c % 10] ?? 'th';
    return `${c}${sfx} century${y < 0 ? ' BCE' : ''}`;
  }
  const hi = ({ 1: 'पहली', 2: 'दूसरी', 3: 'तीसरी', 4: 'चौथी', 6: 'छठी' } as Record<number, string>)[c] ?? `${c}वीं`;
  return `${hi} सदी${y < 0 ? ' ई.पू.' : ''}`;
}

/** the article's own date label when it is short, else its start year ("c. 320 CE") */
function shortWhen(a: Article, lang: Lang): string {
  const { label, start, circa } = a.data.kab;
  if (label && label.length <= 18) return label;
  return `${circa ? (lang === 'en' ? 'c. ' : 'लगभग ') : ''}${formatYear(start, lang)}`;
}

/**
 * Videos of one reel in time order. A video whose article belongs to another era
 * (a misfiled upload) is left out of the reel.
 */
export function reelVideos(reel: Reel, articles: Article[], lang: Lang): Video[] {
  const bySlug = new Map(articles.map((a) => [slugOf(a), a]));
  return data[reel].videos
    .map((v, i) => ({ v, i, a: v.article ? bySlug.get(v.article) : undefined }))
    .filter(({ a }) => !a || (a.data.era as Era) === reel)
    .sort((x, y) => (x.a?.data.kab.start ?? 99999) - (y.a?.data.kab.start ?? 99999) || x.i - y.i)
    .map(({ v, a }) => {
      const year = a?.data.kab.start ?? 0;
      const slug = a ? slugOf(a) : undefined;
      return {
        id: v.id,
        reel,
        title: a?.data.title ?? v.title,
        saar: a?.data.saar ?? '',
        sec: v.duration,
        year,
        yearLabel: a ? shortWhen(a, lang) : '',
        band: a ? band(year, lang) : lang === 'en' ? 'More' : 'अन्य',
        href: a ? articleUrl(a) : undefined,
        img: slug ? (findImage(`lekh/${slug}-sm`) ?? findImage(`lekh/${slug}`)) : undefined,
      };
    });
}
