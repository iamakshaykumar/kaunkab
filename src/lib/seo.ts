/** Helpers for meta descriptions and schema.org JSON-LD. */

export const ORG_NAME = 'कौन कब';
/** Brand names used in schema.org. The Organization node is identical on every page (same @id, same values). */
export const ORG_ALT_NAMES = ['Kaun Kab', 'KaunKab'];
export const REPO_URL = 'https://github.com/iamakshaykumar/kaunkab';
export const PARENT_ORG = { '@type': 'Organization', name: 'AMGR Foundation' };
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
    sameAs: [REPO_URL],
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
