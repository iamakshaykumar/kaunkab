// Rehype plugin: adds width/height to local <img> tags (Markdown images and raw HTML <img> in Markdown)
// that lack them, read from the WebP/PNG/JPEG file in public/, so the browser reserves space (no layout shift).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const cache = new Map();

/** [width, height] of a WebP, PNG or JPEG file, or undefined. */
export function imageSize(buf) {
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = buf.toString('ascii', 12, 16);
    if (chunk === 'VP8X') return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
    if (chunk === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
    if (chunk === 'VP8L') {
      const b = buf.readUInt32LE(21);
      return [1 + (b & 0x3fff), 1 + ((b >> 14) & 0x3fff)];
    }
  }
  if (buf.readUInt32BE(0) === 0x89504e47) return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) return undefined;
      const m = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
      i += 2 + len;
    }
  }
  return undefined;
}

function sizeOf(src) {
  if (!src?.startsWith('/images/')) return undefined;
  if (!cache.has(src)) {
    let size;
    try {
      size = imageSize(readFileSync(join(process.cwd(), 'public', decodeURI(src))));
    } catch {}
    cache.set(src, size);
  }
  return cache.get(src);
}

const walk = (node, fn) => {
  fn(node);
  for (const c of node.children ?? []) walk(c, fn);
};

export function rehypeImgSize() {
  return (tree) => {
    walk(tree, (n) => {
      if (n.type === 'element' && n.tagName === 'img' && !n.properties?.width) {
        const s = sizeOf(n.properties?.src);
        if (s) Object.assign(n.properties, { width: s[0], height: s[1] });
      } else if (n.type === 'raw' && n.value.includes('<img')) {
        n.value = n.value.replace(/<img\b[^>]*>/g, (tag) => {
          if (/\swidth=/.test(tag)) return tag;
          const s = sizeOf(tag.match(/\ssrc="([^"]+)"/)?.[1]);
          return s ? tag.replace(/<img\b/, `<img width="${s[0]}" height="${s[1]}"`) : tag;
        });
      }
    });
  };
}
