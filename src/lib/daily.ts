function fnv1a(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export function dateKey(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Deterministic pick for a calendar day (local time). */
export function pickDaily<T>(items: T[], date: Date): T | undefined {
  if (items.length === 0) return undefined;
  return items[fnv1a(dateKey(date)) % items.length];
}

/** Days since 1970-01-01 for the viewer's local calendar date. */
export const localDayNumber = (d: Date): number =>
  Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);

/** "आज की कहानी": rotate through the story pool (src/lib/storyPool.ts) one item per day. */
export function pickStory<T>(pool: T[], d: Date): T | undefined {
  return pool.length ? pool[localDayNumber(d) % pool.length] : undefined;
}
