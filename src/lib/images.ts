import { existsSync } from 'node:fs';
import { join } from 'node:path';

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
