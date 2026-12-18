import type { APIContext } from 'astro';
import { llmsText } from './llms.txt';

/** /llms-full.txt — the /llms.txt map plus every article in both languages, one line each. */
export async function GET(context: APIContext) {
  return new Response(await llmsText(context, true), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
