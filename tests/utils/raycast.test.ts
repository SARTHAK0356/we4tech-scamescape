import { describe, expect, it } from 'vitest';
import { castRay, raymarch, wallBetween, type RaycastGrid } from '@/utils/raycast';

// 5x5 grid, walls form a vertical wall at col 2, rows 0-4, with a gap at row 2.
const wallsWithGap: boolean[][] = [
  [false, false, true, false, false],
  [false, false, true, false, false],
  [false, false, false, false, false],
  [false, false, true, false, false],
  [false, false, true, false, false],
];
const openGrid: boolean[][] = Array.from({ length: 5 }, () => Array(5).fill(false) as boolean[]);

const TILE = 32;
const gridWithGap: RaycastGrid = { wallGrid: wallsWithGap, tileWidth: TILE, tileHeight: TILE };
const gridOpen: RaycastGrid = { wallGrid: openGrid, tileWidth: TILE, tileHeight: TILE };

function center(col: number, row: number): { x: number; y: number } {
  return { x: col * TILE + TILE / 2, y: row * TILE + TILE / 2 };
}

describe('raymarch', () => {
  it('returns null for a clear straight line', () => {
    const a = center(0, 2);
    const b = center(4, 2);
    expect(raymarch(gridOpen, a.x, a.y, b.x, b.y)).toBeNull();
  });

  it('returns a hit distance when a wall blocks the segment', () => {
    const a = center(0, 0);
    const b = center(4, 0);
    const hit = raymarch(gridWithGap, a.x, a.y, b.x, b.y);
    expect(hit).not.toBeNull();
    expect(hit!).toBeGreaterThan(0);
    expect(hit!).toBeLessThan(Math.hypot(b.x - a.x, b.y - a.y));
  });

  it('passes through a gap in the wall', () => {
    const a = center(0, 2);
    const b = center(4, 2);
    expect(raymarch(gridWithGap, a.x, a.y, b.x, b.y)).toBeNull();
  });

  it('treats out-of-bounds as solid', () => {
    const hit = raymarch(gridOpen, 0, 0, -100, 0);
    expect(hit).not.toBeNull();
  });

  it('returns 0 when starting inside a wall cell', () => {
    const wallStart = center(2, 0);
    const target = center(4, 0);
    expect(raymarch(gridWithGap, wallStart.x, wallStart.y, target.x, target.y)).toBe(0);
  });
});

describe('wallBetween', () => {
  it('mirrors raymarch as a boolean', () => {
    const a = center(0, 0);
    const b = center(4, 0);
    expect(wallBetween(gridWithGap, a.x, a.y, b.x, b.y)).toBe(true);
    const c = center(0, 2);
    const d = center(4, 2);
    expect(wallBetween(gridWithGap, c.x, c.y, d.x, d.y)).toBe(false);
  });
});

describe('castRay', () => {
  it('stops at max distance when nothing is hit', () => {
    const origin = center(0, 2);
    const hit = castRay(gridOpen, origin.x, origin.y, 0, 100);
    expect(hit.distance).toBeCloseTo(100, 5);
  });

  it('stops at the wall when one is in range', () => {
    const origin = center(0, 0);
    const hit = castRay(gridWithGap, origin.x, origin.y, 0, 1000);
    expect(hit.distance).toBeLessThan(1000);
    expect(hit.distance).toBeGreaterThan(0);
  });
});
