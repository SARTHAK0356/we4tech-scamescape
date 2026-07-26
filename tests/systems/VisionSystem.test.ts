import { describe, expect, it } from 'vitest';
import { canSee, type VisionCone } from '@/systems/VisionSystem';
import type { RaycastGrid } from '@/utils/raycast';

const TILE = 32;
const openGrid: RaycastGrid = {
  wallGrid: Array.from({ length: 10 }, () => Array(10).fill(false) as boolean[]),
  tileWidth: TILE,
  tileHeight: TILE,
};

function withWallAt(col: number, row: number): RaycastGrid {
  const wallGrid = openGrid.wallGrid.map((r) => [...r]);
  wallGrid[row]![col] = true;
  return { ...openGrid, wallGrid };
}

const observer = { x: 32, y: 32 }; // tile (1,1)
const facingRightCone: VisionCone = { facingDeg: 0, angleDeg: 60, rangeTiles: 5 };

describe('canSee', () => {
  it('sees a target directly ahead, in range, unobstructed', () => {
    const target = { x: 32 * 4, y: 32 }; // tile (4,1), straight right
    expect(canSee(openGrid, observer, facingRightCone, target)).toBe(true);
  });

  it('does not see a target beyond range', () => {
    const target = { x: 32 * 20, y: 32 };
    expect(canSee(openGrid, observer, facingRightCone, target)).toBe(false);
  });

  it('does not see a target outside the facing cone', () => {
    const target = { x: 32, y: 32 * 4 }; // straight down = 90°, cone is 0°±30°
    expect(canSee(openGrid, observer, facingRightCone, target)).toBe(false);
  });

  it('does not see a target occluded by a wall', () => {
    const grid = withWallAt(2, 1); // wall directly between observer and target
    const target = { x: 32 * 4, y: 32 };
    expect(canSee(grid, observer, facingRightCone, target)).toBe(false);
  });

  it('sees a target at the edge of the cone but not just past it', () => {
    // Target at 45° from observer, cone half-width 30° -> out of cone.
    const target45 = { x: observer.x + 100, y: observer.y + 100 };
    expect(canSee(openGrid, observer, facingRightCone, target45)).toBe(false);

    const wideCone: VisionCone = { facingDeg: 0, angleDeg: 100, rangeTiles: 5 };
    expect(canSee(openGrid, observer, wideCone, target45)).toBe(true);
  });
});
