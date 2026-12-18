/** Helpers for meta descriptions and schema.org JSON-LD. */

export const ORG_NAME = 'कौन कब';
/** Brand names used in schema.org. The Organization node is identical on every page (same @id, same values). */
export const ORG_ALT_NAMES = ['Kaun Kab', 'KaunKab'];
export const REPO_URL = 'https://github.com/iamakshaykumar/kaunkab';
export const PARENT_ORG = { '@type': 'Organization', '@id': 'https://kaunkab.com/#amgr-foundation', name: 'AMGR Foundation' };
/** The site's YouTube channel (videos on article pages and /dekho/ come from it). */
export const YOUTUBE_CHANNEL = 'https://www.youtube.com/@shikshakiore-amgr';
/** Brand name per language edition, for schema.org author/publisher names. */
export const orgName = (lang: 'hi' | 'en' = 'hi'): string => (lang === 'en' ? 'Kaun Kab' : ORG_NAME);

/** Named people and bodies who write and fact-check articles (frontmatter `author` / `reviewedBy` hold the `name`). */
export const PEOPLE: Record<string, { name: string; nameHi: string; id: string; role: string; roleHi: string; sameAs: string[]; type?: 'Person' | 'Organization' }> = {
  'Akshay Kumar': {
    name: 'Akshay Kumar',
    nameHi: 'अक्षय कुमार',
    id: 'akshay-kumar',
    role: 'Founder and editor',
    roleHi: 'संस्थापक और संपादक',
    sameAs: ['https://github.com/iamakshaykumar'],
  },
  'AMGR Foundation': {
    name: 'AMGR Foundation',
    nameHi: 'AMGR फ़ाउंडेशन',
    id: 'amgr-foundation',
    role: 'Fact-checking and review',
    roleHi: 'तथ्य-जाँच और समीक्षा',
    sameAs: [YOUTUBE_CHANNEL],
    type: 'Organization',
  },
};
/** Display name of a byline person in the page language (unknown names are shown as written). */
export const personName = (name: string, lang: 'hi' | 'en'): string => (lang === 'hi' ? PEOPLE[name]?.nameHi ?? name : name);
/** schema.org Person node for a byline name: a full node with @id/url/sameAs for known people, else just the name. */
export function personNode(name: string, site: string) {
  const p = PEOPLE[name];
  if (!p) return { '@type': 'Person', name };
  if (p.type === 'Organization') {
    return { '@type': 'Organization', '@id': `${site}/#${p.id}`, name: p.name, url: `${site}/parichay/#sampadak`, sameAs: p.sameAs };
  }
  return {
    '@type': 'Person',
    '@id': `${site}/#${p.id}`,
    name: p.name,
    alternateName: p.nameHi,
    url: `${site}/parichay/#sampadak`,
    jobTitle: p.role,
    worksFor: { '@id': `${site}/#organization` },
    sameAs: p.sameAs,
  };
}
export const LICENSE = 'https://creativecommons.org/licenses/by-sa/4.0/';

const MAX = 160;

/**
 * A meta description of at most 160 characters: the text itself if it fits,
 * else as many whole sentences (ending in "।" or ".") as fit, else cut at a
 * word boundary with an ellipsis.
 */
export function metaDescription(text: string, max = MAX): string {
  const s = text.replace(/\s+/g, ' ').trim();
  if ([...s].length <= max) return s;
  const sentences = s.match(/[^।.!?]+[।.!?]+/g) ?? [];
  let out = '';
  for (const sentence of sentences) {
    const next = (out + sentence).trim();
    if ([...next].length > max) break;
    out = next;
  }
  if ([...out].length >= 70) return out;
  const cut = [...s].slice(0, max - 1).join('');
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]\s*$/, '')}…`;
}

/** YYYY-MM-DD, without timezone drift (dates are date-only in frontmatter). */
export const isoDate = (d: Date): string => d.toISOString().slice(0, 10);

/** Full ISO 8601 date-time in India Standard Time, for schema.org and article:*_time. */
export const isoDateTime = (d: Date): string => `${isoDate(d)}T00:00:00+05:30`;

export const abs = (path: string, site: URL | string): string => new URL(path, site).href;

export function breadcrumb(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export const orgRef = (site: string) => ({ '@id': `${site}/#organization` });
/** Each language edition is its own WebSite node: /#website (Hindi) and /en/#website (English). */
export const websiteId = (site: string, lang: 'hi' | 'en') => `${site}${lang === 'en' ? '/en' : ''}/#website`;
export const websiteRef = (site: string, lang: 'hi' | 'en' = 'hi') => ({ '@id': websiteId(site, lang) });

/** The one Organization node, emitted the same way on every page that includes it. */
export function organization(site: string) {
  return {
    '@type': 'Organization',
    '@id': `${site}/#organization`,
    name: ORG_NAME,
    alternateName: ORG_ALT_NAMES,
    url: `${site}/`,
    logo: { '@type': 'ImageObject', url: `${site}/logo.png`, width: 512, height: 512 },
    sameAs: [REPO_URL, YOUTUBE_CHANNEL],
    founder: { '@id': `${site}/#akshay-kumar` },
    parentOrganization: PARENT_ORG,
  };
}

/** JSON-LD for a simple site page (about, timeline, audio, series index, contribute) with its breadcrumb. */
export function pageJsonLd(o: {
  type: 'AboutPage' | 'CollectionPage' | 'WebPage';
  site: string;
  lang: 'hi' | 'en';
  path: string;
  name: string;
  description: string;
  homeName: string;
  extra?: Record<string, unknown>;
}) {
  const P = o.lang === 'en' ? '/en' : '';
  const url = `${o.site}${P}${o.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': o.type,
        '@id': url,
        url,
        name: o.name,
        description: o.description,
        inLanguage: o.lang,
        isPartOf: websiteRef(o.site, o.lang),
        ...(o.extra ?? {}),
      },
      breadcrumb([
        { name: o.homeName, url: `${o.site}${P}/` },
        { name: o.name, url },
      ]),
    ],
  };
}

/** Strip the trailing slash from Astro.site for building absolute URLs. */
export const siteBase = (site: URL | undefined): string => (site?.href ?? 'https://kaunkab.com/').replace(/\/$/, '');
