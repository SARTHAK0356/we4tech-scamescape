import { describe, expect, it } from 'vitest';
import { computeJunctions, junctionsNear } from '@/utils/mazeGraph';

// A plus-shaped intersection at (2,2) in a 5x5 grid, everything else walled off
// except the arms, so the branch point is unambiguous.
function buildPlusGrid(): boolean[][] {
  const grid: boolean[][] = Array.from({ length: 5 }, () => Array(5).fill(true) as boolean[]);
  grid[2]![2] = false; // center
  grid[1]![2] = false; // up
  grid[3]![2] = false; // down
  grid[2]![1] = false; // left
  grid[2]![3] = false; // right
  return grid;
}

describe('computeJunctions', () => {
  it('flags a 4-way intersection as a junction', () => {
    const junctions = computeJunctions(buildPlusGrid());
    expect(junctions).toContainEqual({ col: 2, row: 2 });
  });

  it('does not flag a straight corridor cell', () => {
    const grid: boolean[][] = Array.from({ length: 3 }, () => Array(5).fill(true) as boolean[]);
    for (let c = 0; c < 5; c++) grid[1]![c] = false; // horizontal corridor on row 1
    expect(computeJunctions(grid)).toEqual([]);
  });

  it('does not flag dead ends', () => {
    const grid: boolean[][] = [
      [true, true, true],
      [true, false, true],
      [true, true, true],
    ];
    expect(computeJunctions(grid)).toEqual([]);
  });

  it('flags a corner (2 open, adjacent sides) as a junction', () => {
    // Open at (1,1), with its up-neighbor (1,0) and right-neighbor (2,1) also
    // open — an L-corner, not a straight-through corridor.
    const corner: boolean[][] = [
      [true, false, true],
      [true, false, false],
      [true, true, true],
    ];
    const junctions = computeJunctions(corner);
    expect(junctions).toContainEqual({ col: 1, row: 1 });
  });
});

describe('junctionsNear', () => {
  it('filters by Chebyshev radius', () => {
    const junctions = [
      { col: 0, row: 0 },
      { col: 5, row: 5 },
      { col: 1, row: 1 },
    ];
    const near = junctionsNear(junctions, { col: 0, row: 0 }, 1);
    expect(near).toEqual([
      { col: 0, row: 0 },
      { col: 1, row: 1 },
    ]);
  });
});
