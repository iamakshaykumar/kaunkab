// Remark plugin: links the first in-body mention of another article's subject.
//
// Link terms come from each article's title: the part before " — " or ":",
// without a trailing "(…)" date, plus the part before " और " (so
// "अशोक और कलिंग युद्ध" yields both the full phrase and "अशोक").
// Only the first mention of each target is linked, at most MAX_LINKS per
// article, never inside headings, existing links or code.
// An article can opt out with `autolink: false` in its frontmatter.
import { readdirSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';

const DIR = './src/content/articles/hi';
/** Link budget: 8 per article, plus one per 150 words beyond 1,200 (long pillar pages link more of their topic), at most 20. */
const BASE_LINKS = 8;
const MAX_CAP = 20;
export const maxLinksFor = (words) => Math.min(MAX_CAP, BASE_LINKS + Math.max(0, Math.floor((words - 1200) / 150)));
const MIN_LEN = 3;
/** Terms too generic (or too ambiguous) to link to a single article. */
const STOP = new Set([
  'स्वतंत्रता', 'उपनिषद', 'भारत', 'पंचतंत्र', 'बौद्ध', 'पुरी', 'मदुरै', 'मैसूर', 'जहाँगीर', 'लाल क़िले',
  'देशी रियासतों', 'भाषाई राज्यों', 'स्त्री शिक्षा', 'जोधपुर-मेहरानगढ़', 'शून्य', 'लंदन', 'दीवानी', 'पंजाब',
  'मालवा', 'गोंडवाना', 'महाजनपदों', 'संस्कृत साहित्य', 'अर्थशास्त्र', 'उनके प्रशासनिक सुधार',
  // common words that a title happens to start with ("आधार" = "basis", "सूचना" = "information")
  'आधार', 'सूचना', 'पुनर्निर्माण', 'बैंकों', 'आपातकाल',
  // regions, cities and peoples: far broader than the one event/article that names them
  'दक्कन', 'कलकत्ता', 'ओडिशा', 'केरल', 'राजपूत', 'गांधार', 'बांग्लादेश', 'बेंगलुरु', 'सिक्किम', 'जूनागढ़',
  'मलेरकोटला', 'राष्ट्रकूट', 'विक्टोरिया',
  // names shared by several people, or used for someone other than the article's subject
  'सिकंदर', 'जिन्ना', 'हरिश्चंद्र', 'कल्याणी', 'पेरियार', 'सोमनाथ',
]);
/**
 * A match is skipped when the next word continues the name ("सिकंदर लोदी", "शिवाजी द्वितीय",
 * "तुकाराम ओंबले", "नागार्जुन सागर"): the shorter term would point at the wrong person or place.
 */
const NEXT_BLOCK = new Set([
  'लोदी', 'शाह', 'सूरी', 'हयात', 'मीरी', 'द्वितीय', 'तृतीय', 'चतुर्थ', 'राय', 'ओंबले', 'सागर', 'कॉलेज', 'विश्वविद्यालय',
  'अभिलेख', 'नगर', 'मार्ग', 'स्टेशन', 'हवाई', 'मेहता', 'कुमार',
]);
/** Bare years ("1857", "1991") are dates in a sentence, not references to one article. */
const BARE_NUMBER = /^[\d०-९]+$/;
/** Hand-added names that the titles do not yield on their own: term -> article slug. */
const ALIASES = {
  'शिवाजी': 'shivaji-ka-rajyabhishek',
  'शिवाजी महाराज': 'shivaji-ka-rajyabhishek',
  'प्लासी के युद्ध': 'plassey-ki-ladai',
  'प्लासी का युद्ध': 'plassey-ki-ladai',
  'बक्सर के युद्ध': 'buxar-ki-ladai',
  'बक्सर का युद्ध': 'buxar-ki-ladai',
  'सिराजुद्दौला': 'plassey-ki-ladai',
  // "हड़प्पा सभ्यता" is the civilisation itself, not its decline (which also has it in its title)
  'हड़प्पा सभ्यता': 'sindhu-ghati-sabhyata',
  'हड़प्पा संस्कृति': 'sindhu-ghati-sabhyata',
  'सिंधु सभ्यता': 'sindhu-ghati-sabhyata',
  '1857 का विद्रोह': '1857-ka-sangram',
  '1857 के विद्रोह': '1857-ka-sangram',
  '1857 की क्रांति': '1857-ka-sangram',
  'प्रथम स्वतंत्रता संग्राम': '1857-ka-sangram',
  // people with several articles: the name goes to their biography page
  'अकबर': 'akbar',
  'सम्राट अकबर': 'akbar',
  'अशोक': 'samrat-ashok',
  'सम्राट अशोक': 'samrat-ashok',
  'चंद्रगुप्त मौर्य': 'chandragupt-maurya',
  'मुग़ल साम्राज्य': 'mughal-samrajya',
  'मुगल साम्राज्य': 'mughal-samrajya',
  'मौर्य साम्राज्य': 'maurya-samrajya',
};
/** Honorifics stripped to give a bare-name alias ("संत कबीर" -> "कबीर"). */
const HONORIFIC = /^(डॉ\.|लॉर्ड|महात्मा|सम्राट|महाराजा|महारानी|पेशवा|संत|स्वामी|छत्रपति|सुल्तान|रानी|राजा|बाबू|सवाई|श्रीमंत|पंडिता|ख़्वाजा|सर|गुरु)\s+/;
const SKIP = new Set(['heading', 'link', 'linkReference', 'code', 'inlineCode', 'html', 'definition']);

const clean = (s) =>
  s
    .replace(/^["'“”‘’]+|["'“”‘’]+$/g, '')
    .replace(/\s*\([^)]*\)\s*$/, '')
    .trim();

/** Exported for tests. */
export function termsForTitle(title) {
  const main = clean(title.split(/\s+—\s+|:\s/)[0]);
  const out = [main];
  const add = (t) => {
    t = clean(t);
    if (t && !out.includes(t)) out.push(t);
  };
  for (const seg of main.split(/\s+और\s+/)) {
    add(seg);
    // "प्लासी का युद्ध" is usually written in the oblique case: "प्लासी के युद्ध"
    const obl = seg.match(/^(.+) का (\S+)$/);
    if (obl && !obl[2].endsWith('ा')) add(`${obl[1]} के ${obl[2]}`);
    // subject of "X का/की/के Y": "तैमूर का आक्रमण" -> "तैमूर"
    const subj = seg.match(/^(.+?) (?:का|की|के) \S/);
    if (subj && [...subj[1]].length >= 4) add(subj[1]);
  }
  for (const t of [...out]) {
    const bare = t.replace(HONORIFIC, '');
    if (bare !== t && [...bare].length >= 4) add(bare);
  }
  return out.filter((t) => [...t].length >= MIN_LEN && !STOP.has(t) && !BARE_NUMBER.test(t));
}

/** Entries are [slug, title, firstPerson?]. term -> slug. A term claimed by several articles goes to the one whose whole title it is, else it is dropped. */
export function buildTermMap(titles) {
  const claims = new Map();
  const claim = (t, slug, exact) => {
    if (!claims.has(t)) claims.set(t, []);
    claims.get(t).push({ slug, exact });
  };
  for (const [slug, title, person] of titles) {
    const terms = termsForTitle(title);
    terms.forEach((t, i) => claim(t, slug, i === 0));
    // the first person in `kaun`, when the title names them, is the article's subject
    // (gives spelling variants such as "सम्राट अशोक" for a title that says "अशोक")
    if (person) {
      const bare = person.replace(HONORIFIC, '');
      if (title.includes(bare.split(/\s+/)[0])) {
        for (const t of [person, bare]) {
          if ([...t].length >= 4 && !STOP.has(t) && !terms.includes(t)) claim(t, slug, false);
        }
      }
    }
  }
  for (const [t, slug] of Object.entries(ALIASES)) if (titles.some(([s]) => s === slug)) claim(t, slug, true);
  const map = new Map();
  for (const [term, list] of claims) {
    const slugs = new Set(list.map((c) => c.slug));
    if (slugs.size === 1) map.set(term, list[0].slug);
    else {
      const exact = list.filter((c) => c.exact);
      if (exact.length === 1) map.set(term, exact[0].slug);
    }
  }
  return map;
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function readTitles() {
  const titles = [];
  try {
    for (const f of readdirSync(DIR).filter((x) => x.endsWith('.md'))) {
      const fm = readFileSync(`${DIR}/${f}`, 'utf8').split(/^---\s*$/m)[1] ?? '';
      const m = fm.match(/^title:\s*(.+)$/m);
      const person = fm.match(/^kaun:\s*\[([^,\]]+)/m)?.[1].trim().replace(/^["']|["']$/g, '');
      if (m) titles.push([f.slice(0, -3), m[1].trim(), person]);
    }
  } catch {}
  return titles;
}

let cache;
function getIndex() {
  if (cache) return cache;
  const map = buildTermMap(readTitles());
  const terms = [...map.keys()].sort((a, b) => b.length - a.length);
  const re = terms.length
    ? new RegExp(`(?<![\\p{L}\\p{M}])(${terms.map(escapeRe).join('|')})(?![\\p{L}\\p{M}])`, 'gu')
    : null;
  return (cache = { map, re });
}

const textOf = (node) => (node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join(' '));

export function linkTree(tree, selfSlug, index = getIndex(), maxLinks) {
  const { map, re } = index;
  if (!re) return;
  const MAX_LINKS = maxLinks ?? maxLinksFor(textOf(tree).split(/\s+/).filter(Boolean).length);
  const used = new Set([selfSlug]);
  let count = 0;

  const walk = (node) => {
    if (count >= MAX_LINKS || !node.children) return;
    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      if (SKIP.has(child.type)) continue;
      if (child.type !== 'text') {
        walk(child);
        continue;
      }
      const parts = [];
      let last = 0;
      re.lastIndex = 0;
      let m;
      while (count < MAX_LINKS && (m = re.exec(child.value))) {
        const slug = map.get(m[1]);
        if (!slug || used.has(slug)) continue;
        const nextWord = child.value.slice(m.index + m[1].length).match(/^\s+([^\s,.;:!?।()"'*]+)/u)?.[1];
        if (nextWord && NEXT_BLOCK.has(nextWord)) continue;
        used.add(slug);
        count++;
        if (m.index > last) parts.push({ type: 'text', value: child.value.slice(last, m.index) });
        parts.push({ type: 'link', url: `/lekh/${slug}/`, children: [{ type: 'text', value: m[1] }] });
        last = m.index + m[1].length;
      }
      if (!parts.length) continue;
      if (last < child.value.length) parts.push({ type: 'text', value: child.value.slice(last) });
      node.children.splice(i, 1, ...parts);
      i += parts.length - 1;
    }
  };
  walk(tree);
}

export function remarkAutolink() {
  return (tree, file) => {
    const path = file.history?.[0] ?? file.path ?? '';
    if (!/[\\/]articles[\\/]/.test(path)) return;
    if (file.data?.astro?.frontmatter?.autolink === false) return;
    linkTree(tree, basename(path).replace(/\.md$/, ''));
  };
}
