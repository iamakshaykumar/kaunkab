import { describe, expect, it } from 'vitest';
import { localDayNumber, pickDaily, pickStory } from '../src/lib/daily';

describe('pickDaily', () => {
  it('is deterministic for the same date', () => {
    const items = ['x', 'y', 'z', 'w', 'v'];
    expect(pickDaily(items, new Date(2026, 0, 1))).toBe(pickDaily(items, new Date(2026, 0, 1, 23, 59)));
  });
  it('varies across days', () => {
    const items = Array.from({ length: 20 }, (_, i) => i);
    const picks = new Set(Array.from({ length: 10 }, (_, d) => pickDaily(items, new Date(2026, 0, d + 1))));
    expect(picks.size).toBeGreaterThan(1);
  });
  it('returns undefined for an empty list', () => {
    expect(pickDaily([], new Date())).toBeUndefined();
  });
});

describe('pickStory', () => {
  it('rotates by local calendar day', () => {
    expect(localDayNumber(new Date(1970, 0, 1, 23, 59))).toBe(0);
    expect(localDayNumber(new Date(2026, 11, 16, 0, 1))).toBe(20803);
    const pool = ['a', 'b', 'c'];
    expect(pickStory(pool, new Date(2026, 11, 16))).toBe(pool[20803 % 3]);
    expect(pickStory(pool, new Date(2026, 11, 17))).toBe(pool[20804 % 3]);
    expect(pickStory([], new Date())).toBeUndefined();
  });
});
