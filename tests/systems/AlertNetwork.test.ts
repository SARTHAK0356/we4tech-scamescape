import { describe, expect, it } from 'vitest';
import { broadcastAlert, type AlertCandidate } from '@/systems/AlertNetwork';

describe('broadcastAlert', () => {
  const candidates: AlertCandidate[] = [
    { id: 'a', x: 0, y: 0, recruitable: true },
    { id: 'b', x: 10, y: 0, recruitable: true },
    { id: 'c', x: 20, y: 0, recruitable: true },
    { id: 'd', x: 500, y: 0, recruitable: true }, // out of radius
    { id: 'e', x: 5, y: 0, recruitable: false }, // in radius but not recruitable
  ];

  it('recruits nearest recruitable candidates within radius, nearest first', () => {
    const result = broadcastAlert(candidates, 0, 0, 50, 5, 'source');
    expect(result).toEqual(['a', 'b', 'c']);
  });

  it('caps at maxResponders', () => {
    const result = broadcastAlert(candidates, 0, 0, 50, 2, 'source');
    expect(result).toEqual(['a', 'b']);
  });

  it('excludes the alerting enemy itself', () => {
    const result = broadcastAlert(candidates, 0, 0, 50, 5, 'a');
    expect(result).not.toContain('a');
  });

  it('excludes non-recruitable and out-of-radius candidates', () => {
    const result = broadcastAlert(candidates, 0, 0, 50, 5, 'source');
    expect(result).not.toContain('d');
    expect(result).not.toContain('e');
  });

  it('returns an empty array when nothing qualifies', () => {
    expect(broadcastAlert([], 0, 0, 50, 5, 'source')).toEqual([]);
  });
});
