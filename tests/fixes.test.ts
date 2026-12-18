import { describe, expect, it } from 'vitest';
import { clip } from '../src/lib/text';
import { maxLinksFor, buildTermMap } from '../src/lib/remark-autolink.mjs';
import { imageSize } from '../src/lib/rehype-img-size.mjs';
import { personName, personNode } from '../src/lib/seo';

describe('clip', () => {
  it('keeps short text', () => expect(clip('छोटा पाठ', 20)).toBe('छोटा पाठ'));
  it('cuts long text at a word boundary with an ellipsis', () => {
    const out = clip('one two three four five six seven', 15);
    expect(out.endsWith('…')).toBe(true);
    expect([...out].length).toBeLessThanOrEqual(16);
    expect(out).toBe('one two three…');
  });
});

describe('autolink budget', () => {
  it('is 8 for normal articles and grows for long ones, capped at 20', () => {
    expect(maxLinksFor(500)).toBe(8);
    expect(maxLinksFor(1200)).toBe(8);
    expect(maxLinksFor(1800)).toBe(12);
    expect(maxLinksFor(10000)).toBe(20);
  });
  it('sends Harappan civilisation to the civilisation, not its decline', () => {
    const map = buildTermMap([
      ['sindhu-ghati-sabhyata', 'सिंधु घाटी सभ्यता'],
      ['sindhu-sabhyata-ka-patan', 'हड़प्पा सभ्यता का पतन'],
    ]);
    expect(map.get('हड़प्पा सभ्यता')).toBe('sindhu-ghati-sabhyata');
  });
});

describe('imageSize', () => {
  it('reads a PNG header', () => {
    const png = Buffer.alloc(24);
    png.writeUInt32BE(0x89504e47, 0);
    png.writeUInt32BE(640, 16);
    png.writeUInt32BE(360, 20);
    expect(imageSize(png)).toEqual([640, 360]);
  });
});

describe('byline people', () => {
  it('shows the Hindi name on Hindi pages', () => expect(personName('Akshay Kumar', 'hi')).toBe('अक्षय कुमार'));
  it('builds a linked Person node for known people and a bare one otherwise', () => {
    expect(personNode('Akshay Kumar', 'https://kaunkab.com')).toMatchObject({ '@id': 'https://kaunkab.com/#akshay-kumar', sameAs: ['https://github.com/iamakshaykumar'] });
    expect(personNode('Someone Else', 'https://kaunkab.com')).toEqual({ '@type': 'Person', name: 'Someone Else' });
  });
});
