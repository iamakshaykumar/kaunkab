import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { remarkAutolink } from './src/lib/remark-autolink.mjs';
import { rehypeFootnoteLabel } from './src/lib/rehype-footnote-label.mjs';
import { rehypeImgSize } from './src/lib/rehype-img-size.mjs';

const SITE = 'https://kaunkab.com';

const fmOf = (path) => readFileSync(path, 'utf8').split(/^---\s*$/m)[1] ?? '';
const fmPick = (fm, k) => fm.match(new RegExp(`^${k}:\\s*["']?(.+?)["']?\\s*$`, 'm'))?.[1];
const fmDate = (fm, k) => fm.match(new RegExp(`^${k}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
const newest = (dates) => dates.filter(Boolean).sort().at(-1);

/**
 * Per-language article facts for the sitemap: slug -> last-modified date (frontmatter `updated`, else
 * `published`), series, era, banner image, title, summary.
 */
const articleInfo = (lang) => {
  const dir = `./src/content/articles/${lang}`;
  const map = new Map();
  try {
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
      const fm = fmOf(`${dir}/${f}`);
      map.set(f.slice(0, -3), {
        date: fmDate(fm, 'updated') ?? fmDate(fm, 'published'),
        series: fm.match(/^series:\s*\{\s*id:\s*([\w-]+)/m)?.[1],
        era: fmPick(fm, 'era'),
        image: fm.match(/^image:\s*\n\s+src:\s*["']?([^"'\n]+)/m)?.[1],
        title: fmPick(fm, 'title')?.replace(/^["']|["']$/g, ''),
        saar: fmPick(fm, 'saar')?.replace(/^["']|["']$/g, ''),
        youtube: fmPick(fm, 'youtube'),
      });
    }
  } catch {}
  return map;
};
const INFO = { hi: articleInfo('hi'), en: articleInfo('en') };

/** newest article date per series / per era / overall, per language: lastmod for the hub pages that list them */
const hubDates = (lang) => {
  const series = new Map();
  const era = new Map();
  for (const a of INFO[lang].values()) {
    if (a.series) series.set(a.series, newest([series.get(a.series), a.date]));
    if (a.era) era.set(a.era, newest([era.get(a.era), a.date]));
  }
  return { series, era, all: newest([...INFO[lang].values()].map((a) => a.date)) };
};
const HUBS = { hi: hubDates('hi'), en: hubDates('en') };

/** book slug -> its updated/published date (books/<lang>/<slug>.md) */
const bookDates = (() => {
  const map = new Map();
  try {
    for (const f of readdirSync('./src/content/books/hi').filter((x) => x.endsWith('.md'))) {
      const fm = fmOf(`./src/content/books/hi/${f}`);
      map.set(f.slice(0, -3), fmDate(fm, 'updated') ?? fmDate(fm, 'published'));
    }
  } catch {}
  return map;
})();

/** article slug -> its channel video (videos.json), for <video:video> entries */
const VIDEOS = (() => {
  const map = new Map();
  try {
    const data = JSON.parse(readFileSync('./src/lib/videos.json', 'utf8'));
    for (const r of Object.values(data)) for (const v of r.videos ?? []) if (v.article && !map.has(v.article)) map.set(v.article, v);
  } catch {}
  return map;
})();

const xmlSafe = (s) => (s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');

/** Utility pages that should not be indexed (also marked noindex in the page). */
const NOINDEX = ['/khoj/', '/en/khoj/', '/404/', '/en/404/', '/suno/', '/en/suno/'];

export default defineConfig({
  site: SITE,
  output: 'static',
  // small per-page CSS: inline it so the first paint does not wait on a stylesheet request
  build: { inlineStylesheets: 'always' },
  trailingSlash: 'always',
  // there is no article index at /lekh/: the timeline lists every article
  redirects: { '/lekh/': '/timeline/', '/en/lekh/': '/en/timeline/' },
  i18n: {
    defaultLocale: 'hi',
    locales: ['hi', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  markdown: {
    remarkPlugins: [remarkAutolink],
    rehypePlugins: [rehypeFootnoteLabel, rehypeImgSize],
  },
  integrations: [
    sitemap({
      // hreflang pairs in the sitemap: /x/ (Hindi) <-> /en/x/ (English)
      i18n: { defaultLocale: 'hi', locales: { hi: 'hi', en: 'en' } },
      filter: (page) => !NOINDEX.some((p) => new URL(page).pathname === p),
      serialize(item) {
        const path = new URL(item.url).pathname;
        const lang = path.startsWith('/en/') ? 'en' : 'hi';
        const rest = lang === 'en' ? path.slice(3) : path;
        let date;
        const art = rest.match(/^\/lekh\/([^/]+)\/$/);
        if (art) {
          const a = INFO[lang].get(art[1]);
          date = a?.date;
          if (a?.image) item.img = [{ url: `${SITE}${a.image}` }];
          const v = VIDEOS.get(art[1]);
          if (v && a) {
            item.video = [
              {
                thumbnail_loc: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
                title: xmlSafe(a.title),
                description: xmlSafe(a.saar).slice(0, 2000),
                player_loc: `https://www.youtube-nocookie.com/embed/${v.id}`,
                duration: v.duration,
                ...(v.uploaded ? { publication_date: `${v.uploaded}T00:00:00+05:30` } : {}),
                family_friendly: 'yes',
              },
            ];
          }
        } else if (rest.match(/^\/series\/([^/]+)\/$/)) date = HUBS[lang].series.get(rest.split('/')[2]);
        else if (rest.match(/^\/kaal\/([^/]+)\/$/)) date = HUBS[lang].era.get(rest.split('/')[2]);
        else if (rest.match(/^\/pustak\/([^/]+)\//)) date = bookDates.get(rest.split('/')[2]);
        else if (['/', '/series/', '/kaun/', '/timeline/', '/dekho/', '/pustak/', '/kaal/'].includes(rest)) date = HUBS[lang].all;
        if (date) item.lastmod = new Date(`${date}T00:00:00Z`).toISOString();
        // x-default -> the Hindi page (same as the <link rel="alternate" hreflang="x-default"> in the page head)
        if (item.links?.length) {
          const hi = item.links.find((l) => l.lang === 'hi');
          if (hi && !item.links.some((l) => l.lang === 'x-default')) item.links.push({ url: hi.url, lang: 'x-default' });
        }
        return item;
      },
    }),
  ],
});
