import { describe, expect, it } from 'vitest';
import { findPath, gridToPixelCenter, pixelToGrid } from '@/systems/Pathfinder';

// 5x5 grid: a wall column at col 2 with a single gap at row 2, forcing a detour.
const wallsWithGap: boolean[][] = [
  [false, false, true, false, false],
  [false, false, true, false, false],
  [false, false, false, false, false],
  [false, false, true, false, false],
  [false, false, true, false, false],
];

const fullyWalled: boolean[][] = Array.from({ length: 5 }, () => Array(5).fill(true) as boolean[]);

describe('findPath', () => {
  it('finds a direct path with no obstacles', () => {
    const open: boolean[][] = Array.from({ length: 5 }, () => Array(5).fill(false) as boolean[]);
    const path = findPath(open, { col: 0, row: 0 }, { col: 4, row: 0 });
    expect(path).not.toBeNull();
    expect(path![0]).toEqual({ col: 0, row: 0 });
    expect(path![path!.length - 1]).toEqual({ col: 4, row: 0 });
    expect(path!.length).toBe(5); // shortest 4-directional path, no detour needed
  });

  it('routes through the gap when a wall blocks the direct route', () => {
    const path = findPath(wallsWithGap, { col: 0, row: 0 }, { col: 4, row: 0 });
    expect(path).not.toBeNull();
    expect(path!.some((c) => c.col === 2 && c.row === 2)).toBe(true);
  });

  it('returns null when start or goal is unreachable/unwalkable', () => {
    expect(findPath(fullyWalled, { col: 0, row: 0 }, { col: 4, row: 4 })).toBeNull();
  });

  it('returns a single-cell path when start equals goal', () => {
    const open: boolean[][] = Array.from({ length: 3 }, () => Array(3).fill(false) as boolean[]);
    expect(findPath(open, { col: 1, row: 1 }, { col: 1, row: 1 })).toEqual([{ col: 1, row: 1 }]);
  });
});

describe('pixel <-> grid conversion', () => {
  it('round-trips through cell center', () => {
    const cell = pixelToGrid(100, 68, 32, 32);
    expect(cell).toEqual({ col: 3, row: 2 });
    const px = gridToPixelCenter(cell, 32, 32);
    expect(px).toEqual({ x: 112, y: 80 });
  });
});
