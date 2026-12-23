import { existsSync } from 'node:fs';
import { join } from 'node:path';
import mats from './imageMats.json';

const EXTS = ['.webp', '.jpg', '.jpeg', '.png', '.avif'];

/**
 * Build-time lookup of an optional image under public/images/.
 * `base` is a path without extension, e.g. "lekh/maurya-samrajya".
 * Returns the public URL ("/images/lekh/maurya-samrajya.webp") or undefined.
 */
export function findImage(base: string, root = join(process.cwd(), 'public')): string | undefined {
  for (const ext of EXTS) {
    const rel = `images/${base}${ext}`;
    if (existsSync(join(root, rel))) return `/${rel}`;
  }
  return undefined;
}

/**
 * `srcset` for an image that has a smaller "-sm" variant (640 px wide, made by scripts/optimize-images.mjs),
 * so cards and tiles shown at ~350-600 px do not download the full-size file. undefined when there is no variant.
 */
export function smallSrcset(src: string | undefined, fullWidth: number, root = join(process.cwd(), 'public')): string | undefined {
  if (!src) return undefined;
  const sm = src.replace(/\.(webp|jpe?g|png|avif)$/, '-sm.$1');
  if (sm === src || !existsSync(join(root, sm.replace(/^\//, '')))) return undefined;
  return `${sm} 640w, ${src} ${fullWidth}w`;
}

/**
 * Portrait pictures were padded to 16:9 with a blurred copy of themselves. For those, this returns a style that cuts
 * the blurred sides away, so the picture sits on its parent's plain background (use background: var(--mat)).
 * undefined for ordinary wide pictures. Only for 16:9 boxes with object-fit: cover; a portrait box (3/4) needs nothing.
 */
export function matStyle(src: string | undefined): string | undefined {
  const key = src?.replace(/^\/images\//, '').replace(/(-sm|-md)?\.\w+$/, '');
  const pct = key ? (mats as Record<string, number>)[key] : undefined;
  return pct ? `clip-path: inset(0 ${pct}%)` : undefined;
}
