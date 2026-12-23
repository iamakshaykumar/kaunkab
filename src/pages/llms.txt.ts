import type { APIContext } from 'astro';
import { articleUrl, getArticles, getSeriesArticles, getSeriesList } from '../lib/content';
import { bookUrl, getBooks } from '../lib/books';
import { ERAS, eraRangeLabel, eraTitle } from '../lib/eras';
import { t } from '../i18n/hi';

/**
 * /llms.txt — a short Markdown map of the site for AI agents (llmstxt.org format): eras, series and key
 * pages. /llms-full.txt (built by `llmsText(context, true)`) adds every article in both languages.
 */
export async function llmsText(context: APIContext, full: boolean): Promise<string> {
  const site = context.site!.href.replace(/\/$/, '');
  const articles = await getArticles();
  const series = await getSeriesList();
  const articlesEn = await getArticles('en');
  const seriesEn = await getSeriesList('en');
  const lines: string[] = [
    `# ${t.siteName} (Kaun Kab)`,
    '',
    `> ${t.tagline}। सिंधु घाटी से इक्कीसवीं सदी तक भारतीय इतिहास के ${articles.length} लेख, सरल हिंदी में। हर लेख में स्रोत दिए गए हैं। सामग्री CC BY-SA 4.0 के तहत है।`,
    '',
    '## काल',
    '',
    ...ERAS.map((e) => `- [${eraTitle(e.id)}](${site}/kaal/${e.id}/): ${eraRangeLabel(e.id)}। ${e.blurb}`),
    '',
    '## शृंखलाएँ',
    '',
  ];
  for (const s of series) {
    const id = s.id.replace(/^hi\//, '');
    const n = (await getSeriesArticles(id)).length;
    lines.push(`- [${s.data.title}](${site}/series/${id}/): ${s.data.description} (${n} भाग)`);
  }
  lines.push('', '## पुस्तकें', '');
  for (const b of await getBooks('hi')) lines.push(`- [${b.data.title}](${site}${bookUrl(b)}): ${b.data.author}, ${b.data.yearLabel ?? b.data.year}। ${b.data.saar}`);
  lines.push(
    '',
    '## अन्य',
    '',
    `- [समयरेखा](${site}/timeline/): सभी लेख तारीख़ के क्रम में`,
    `- [व्यक्ति](${site}/kaun/): सभी व्यक्तियों के परिचय, समूह के हिसाब से`,
    `- [वीडियो](${site}/dekho/): लेखों से बने वीडियो — प्राचीन, मध्यकाल और आधुनिक, समय-क्रम में`,
    `- [परिचय और संपादकीय नीति](${site}/parichay/)`,
    `- [गोपनीयता नीति](${site}/privacy/)`,
    `- [RSS फ़ीड](${site}/rss.xml)`,
    `- [English edition](${site}/en/): the same articles translated into English, under /en/ (e.g. ${site}/en/timeline/)`,
    `- [English RSS feed](${site}/en/rss.xml)`,
    '',
    '## English edition',
    '',
    `Every article is also available in English under /en/ (${articlesEn.length} articles), translated from the Hindi original.`,
    '',
    ...ERAS.map((e) => `- [${eraTitle(e.id, 'en')}](${site}/en/kaal/${e.id}/): ${eraRangeLabel(e.id, 'en')}. ${e.blurbEn}`),
    `- [Timeline](${site}/en/timeline/): all articles in date order`,
    `- [People](${site}/en/kaun/): profiles of every person covered, by group`,
    `- [About and editorial policy](${site}/en/parichay/)`,
    '',
    '### Books (English)',
    '',
    ...(await getBooks('en')).map((b) => `- [${b.data.title}](${site}${bookUrl(b)}): ${b.data.author}, ${b.data.yearLabel ?? b.data.year}. ${b.data.saar}`),
    '',
    '### Series (English)',
    '',
  );
  for (const s of seriesEn) {
    const id = s.id.replace(/^en\//, '');
    const n = (await getSeriesArticles(id, 'en')).length;
    lines.push(`- [${s.data.title}](${site}/en/series/${id}/): ${s.data.description} (${n} parts)`);
  }
  if (!full) {
    lines.push(
      '',
      '## Optional',
      '',
      `- [सभी लेखों की सूची / every article, both languages](${site}/llms-full.txt): ${articles.length} Hindi and ${articlesEn.length} English articles, one line each`,
      `- [Sitemap](${site}/sitemap-index.xml)`,
      '',
    );
    return lines.join('\n');
  }
  lines.push(
    '',
    '## Optional',
    '',
    ...articles.map((a) => `- [${a.data.title}](${site}${articleUrl(a)}): ${a.data.description ?? a.data.saar.split(/(?<=[।.])\s/)[0]}`),
    '',
    '### English articles',
    '',
    ...articlesEn.map((a) => `- [${a.data.title}](${site}${articleUrl(a)}): ${a.data.description ?? a.data.saar.split(/(?<=[।.])\s/)[0]}`),
    '',
  );
  return lines.join('\n');
}

export async function GET(context: APIContext) {
  return new Response(await llmsText(context, false), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
