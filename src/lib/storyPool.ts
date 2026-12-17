/**
 * "आज की कहानी" (story of the day): a fixed pool of stories that have a video, one per day,
 * the same for everyone. Used by the homepage hero and by /data/kahani.json (the Android app).
 */
import { slugOf, type Article } from './content';
import { formatYear } from './dates';
import { findVideo } from './videos';
import { findImage } from './images';
import type { Lang } from '../i18n';

export interface StoryPick {
  /** title */ t: string;
  /** saar */ s: string;
  /** formatted year */ y: string;
  /** era id */ e: string;
  /** article path */ h: string;
  /** image path */ i: string;
  /** YouTube video id */ v: string;
  /** video minutes */ m: number;
  /** slug */ k: string;
}

export const POOL = 60;

export function storyPool(articles: Article[], lang: Lang): StoryPick[] {
  const P = lang === 'en' ? '/en' : '';
  const withVideo = articles.flatMap((a) => {
    const slug = slugOf(a);
    const video = findVideo(slug);
    const img = findImage(`lekh/${slug}-sm`) ?? findImage(`lekh/${slug}`);
    return video && img ? [{ a, slug, video, img }] : [];
  });
  const step = Math.max(1, Math.floor(withVideo.length / POOL));
  return withVideo
    .filter((_, i) => i % step === 0)
    .slice(0, POOL)
    .map(({ a, slug, video, img }) => ({
      t: a.data.title,
      s: a.data.saar,
      y: formatYear(a.data.kab.start, lang),
      e: a.data.era,
      h: `${P}/lekh/${slug}/`,
      i: img,
      v: video.id,
      m: Math.max(1, Math.round(video.sec / 60)),
      k: slug,
    }));
}
