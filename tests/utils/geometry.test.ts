import { describe, expect, it } from 'vitest';
import { distance, findNearestInRange, normalize, pickFacing } from '@/utils/geometry';

describe('distance', () => {
  it('computes euclidean distance', () => {
    expect(distance(0, 0, 3, 4)).toBe(5);
    expect(distance(2, 2, 2, 2)).toBe(0);
  });
});

describe('normalize', () => {
  it('returns a unit vector', () => {
    const v = normalize(3, 4);
    expect(v.x).toBeCloseTo(0.6);
    expect(v.y).toBeCloseTo(0.8);
    expect(Math.hypot(v.x, v.y)).toBeCloseTo(1);
  });

  it('returns {0,0} for zero-length input (no NaN)', () => {
    expect(normalize(0, 0)).toEqual({ x: 0, y: 0 });
  });

  it('diagonal input normalizes to the same magnitude as cardinal (anti diagonal-speed-boost)', () => {
    const diag = normalize(1, 1);
    const cardinal = normalize(1, 0);
    expect(Math.hypot(diag.x, diag.y)).toBeCloseTo(Math.hypot(cardinal.x, cardinal.y));
  });
});

describe('pickFacing', () => {
  it('picks the dominant axis, cardinal-only output', () => {
    expect(pickFacing(1, 0)).toBe('right');
    expect(pickFacing(-1, 0)).toBe('left');
    expect(pickFacing(0, 1)).toBe('down');
    expect(pickFacing(0, -1)).toBe('up');
  });

  it('diagonal input collapses to nearest cardinal (GDD §7.1)', () => {
    expect(pickFacing(0.9, 0.1)).toBe('right');
    expect(pickFacing(0.1, 0.9)).toBe('down');
  });

  it('zero vector keeps the fallback (last facing)', () => {
    expect(pickFacing(0, 0, 'up')).toBe('up');
    expect(pickFacing(0, 0)).toBe('down');
  });
});

describe('findNearestInRange', () => {
  const items = [
    { id: 'a', x: 0, y: 0 },
    { id: 'b', x: 10, y: 0 },
    { id: 'c', x: 100, y: 0 },
  ];

  it('returns the nearest item within radius', () => {
    expect(findNearestInRange(items, 9, 0, 48)?.id).toBe('b');
  });

  it('returns null when nothing is in range', () => {
    expect(findNearestInRange(items, 500, 500, 48)).toBeNull();
  });

  it('is inclusive at exactly the radius boundary', () => {
    expect(findNearestInRange(items, 0, 0, 10)?.id).toBe('a');
    expect(findNearestInRange([{ id: 'edge', x: 48, y: 0 }], 0, 0, 48)?.id).toBe('edge');
  });

  it('returns empty-array-safe null', () => {
    expect(findNearestInRange([], 0, 0, 48)).toBeNull();
  });
});
