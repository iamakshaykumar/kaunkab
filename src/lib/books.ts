/** Books section (/pustak/): books, their chapters, URLs and getStaticPaths. */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export type Book = CollectionEntry<'books'>;
export type Chapter = CollectionEntry<'chapters'>;

const prefix = (lang: Lang) => (lang === 'en' ? '/en' : '');
const langOf = (entry: { id: string }): Lang => (entry.id.startsWith('en/') ? 'en' : 'hi');

/** "hi/my-india" -> "my-india" */
export const bookSlug = (book: Book): string => book.id.replace(/^[a-z]{2}\//, '');
/** "hi/my-india/mothi" -> "mothi" */
export const chapterSlug = (chapter: Chapter): string => chapter.id.split('/').pop()!;

export const bookUrl = (book: Book): string => `${prefix(langOf(book))}/pustak/${bookSlug(book)}/`;
export const chapterUrl = (chapter: Chapter): string =>
  `${prefix(langOf(chapter))}/pustak/${chapter.data.book}/${chapterSlug(chapter)}/`;

export async function getBooks(lang: Lang = 'hi'): Promise<Book[]> {
  const all = await getCollection('books', (e) => e.id.startsWith(`${lang}/`));
  return all.sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999) || a.data.title.localeCompare(b.data.title, lang));
}

/** Chapters of one book, in reading order. */
export async function getChapters(book: string, lang: Lang = 'hi'): Promise<Chapter[]> {
  const all = await getCollection('chapters', (e) => e.id.startsWith(`${lang}/${book}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Words in a Markdown body, ignoring HTML tags (for reading time). */
export const wordCount = (body = ''): number => body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

export async function bookPaths(lang: Lang) {
  const books = await getBooks(lang);
  return Promise.all(
    books.map(async (book) => ({
      params: { book: bookSlug(book) },
      props: { book, chapters: await getChapters(bookSlug(book), lang) },
    })),
  );
}

export async function chapterPaths(lang: Lang) {
  const out = [];
  for (const book of await getBooks(lang)) {
    const chapters = await getChapters(bookSlug(book), lang);
    for (const chapter of chapters) {
      out.push({ params: { book: bookSlug(book), chapter: chapterSlug(chapter) }, props: { book, chapter, chapters } });
    }
  }
  return out;
}
