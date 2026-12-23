import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { readdirSync } from 'node:fs';
import { ERA_IDS } from './lib/eras';
import { articleIssues } from './lib/validate';

const seriesIds = (() => {
  try {
    return readdirSync('./src/content/series/hi').filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
  } catch {
    return [];
  }
})();

const kab = z.object({
  start: z.number().int(),
  end: z.number().int().optional(),
  month: z.number().int().min(1).max(12).optional(),
  day: z.number().int().min(1).max(31).optional(),
  circa: z.boolean().optional(),
  label: z.string().optional(),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z
    .object({
      title: z.string().min(1),
      /** shorter, query-shaped title for the <title> tag (site name is appended); falls back to `title` */
      seoTitle: z.string().max(70).optional(),
      era: z.enum(ERA_IDS),
      kab,
      published: z.coerce.date(),
      /** last substantive revision (YYYY-MM-DD); shown on the page and used as dateModified */
      updated: z.coerce.date().optional(),
      /** byline: who wrote / who checked the facts */
      author: z.string().optional(),
      reviewedBy: z.string().optional(),
      /** short meta description (120-160 chars); falls back to a trimmed `saar` */
      description: z.string().max(170).optional(),
      /** Wikidata ID of the main subject, e.g. Q8597 — emitted as schema.org sameAs */
      wikidata: z.string().regex(/^Q\d+$/).optional(),
      /** set to false to turn off automatic in-text links to other articles */
      autolink: z.boolean().optional(),
      kaun: z.array(z.string()).optional(),
      kahan: z.array(z.string()).optional(),
      saar: z.string().min(10, 'saar (सारांश) कम से कम 10 अक्षर का होना चाहिए'),
      sources: z
        .array(z.object({ title: z.string().min(1), url: z.string().url().optional() }))
        .min(1, 'कम से कम एक स्रोत (source) ज़रूरी है'),
      tags: z.array(z.string()).optional(),
      series: z.object({ id: z.string(), order: z.number().int().min(1) }).optional(),
      quiz: z
        .array(
          z
            .object({
              q: z.string(),
              options: z.array(z.string()).min(2),
              answer: z.number().int().min(0),
            })
            .refine((x) => x.answer < x.options.length, 'quiz: answer विकल्पों की संख्या से कम होना चाहिए'),
        )
        .optional(),
      didYouKnow: z.array(z.string()).optional(),
      image: z.object({ src: z.string(), alt: z.string(), credit: z.string() }).optional(),
      /** YouTube video ID of a video made from this article, shown on the article page */
      youtube: z.string().regex(/^[\w-]{11}$/).optional(),
    })
    .superRefine((d, ctx) => {
      for (const issue of articleIssues(d, seriesIds)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, ...issue });
      }
    }),
});

const series = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/series' }),
  schema: z.object({ title: z.string(), description: z.string(), order: z.number().int().optional() }),
});

/** Optional long intro for each era page (src/content/kaal/<lang>/<era>.md, body only). */
const kaal = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/kaal' }),
  schema: z.object({ title: z.string().optional() }),
});

const image = z.object({ src: z.string(), alt: z.string(), credit: z.string() });

/** Books (src/content/books/<lang>/<book>.md): the body is the book's introduction page. */
const books = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/books' }),
  schema: z.object({
    title: z.string().min(1),
    originalTitle: z.string(),
    author: z.string(),
    /** author name for schema.org (Latin script); falls back to `author` */
    authorEn: z.string().optional(),
    /** 'Organization' for a body such as the Constituent Assembly */
    authorType: z.enum(['Person', 'Organization']).optional(),
    year: z.number().int(),
    /** shown instead of `year`, e.g. for an old work known through a later translation */
    yearLabel: z.string().optional(),
    /** when this edition went up on the site, and its last substantive revision (used for schema.org dates) */
    published: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    /** short note shown under the contents list (how this edition was made) */
    note: z.string().optional(),
    /** note shown above each chapter's full original text; [label](url) links allowed */
    textNote: z.string().optional(),
    saar: z.string().min(10),
    description: z.string().max(170).optional(),
    order: z.number().int().optional(),
    image: image.optional(),
    sources: z.array(z.object({ title: z.string().min(1), url: z.string().url().optional() })).optional(),
  }),
});

/** Chapters, retold in our own words (src/content/chapters/<lang>/<book>/<slug>.md). */
const chapters = defineCollection({
  loader: glob({ pattern: '*/*/*.md', base: './src/content/chapters' }),
  schema: z.object({
    book: z.string(),
    order: z.number().int().min(0),
    title: z.string().min(1),
    originalTitle: z.string(),
    /** label shown before the title, e.g. "भाग III" / "Part III"; defaults to "अध्याय N" */
    label: z.string().optional(),
    saar: z.string().min(10),
    description: z.string().max(170).optional(),
    image: image.optional(),
  }),
});

/** Full original text of a chapter (src/content/booktext/<book>/<chapter>.md), shown below the explanation in both languages. */
const booktext = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/booktext' }),
  schema: z.object({}).passthrough(),
});

export const collections = { articles, series, kaal, books, chapters, booktext };
