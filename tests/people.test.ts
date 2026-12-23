import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { PEOPLE_GROUPS, personName, yearSpan } from '../src/lib/people';

describe('people directory', () => {
  const slugs = PEOPLE_GROUPS.flatMap((g) => g.slugs);
  it('lists each person once', () => {
    expect(slugs.filter((s, i) => slugs.indexOf(s) !== i)).toEqual([]);
  });
  it('only lists articles that exist in both languages', () => {
    expect(slugs.flatMap((s) => ['hi', 'en'].map((l) => `src/content/articles/${l}/${s}.md`)).filter((f) => !existsSync(f))).toEqual([]);
  });
  it('shows only members of the group before it is opened', () => {
    expect(PEOPLE_GROUPS.flatMap((g) => g.top.filter((s) => !g.slugs.includes(s)))).toEqual([]);
  });
  it('reads the name from the title, or from kaun when the title names more', () => {
    expect(personName('akbar', { title: 'अकबर — जीवन, शासन और नीतियाँ' }, 'hi')).toBe('अकबर');
    expect(personName('hyder-ali', { title: 'Hyder Ali and the Rise of Mysore', kaun: ['Hyder Ali'] }, 'en')).toBe('Hyder Ali');
  });
  it('writes the era once', () => {
    expect(yearSpan({ start: 1556, end: 1605 }, 'hi')).toBe('1556–1605 ई.');
    expect(yearSpan({ start: -268, end: -232 }, 'en')).toBe('268–232 BCE');
    expect(yearSpan({ start: -20, end: 40, circa: true }, 'en')).toBe('c. 20 BCE – 40 CE');
  });
});
