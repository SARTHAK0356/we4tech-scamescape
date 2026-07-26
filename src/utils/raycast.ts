/**
 * Pure grid raycasting (Amanatides & Woo DDA) — no Phaser imports, Vitest-covered
 * directly. Used by systems/VisionSystem.ts for line-of-sight occlusion checks
 * and, later, for wall-clipped cone rendering. Operates on the same
 * `wallGrid: boolean[][]` produced by core/TiledMapLoader.ts.
 */

export interface RaycastGrid {
  wallGrid: readonly (readonly boolean[])[];
  tileWidth: number;
  tileHeight: number;
}

/**
 * Marches a ray from (x0,y0) to (x1,y1) (pixel coords) through the wall grid,
 * stepping cell-by-cell (Amanatides & Woo). Returns the pixel distance at which
 * a wall was hit, or null if the ray reaches (x1,y1) unobstructed.
 */
export function raymarch(grid: RaycastGrid, x0: number, y0: number, x1: number, y1: number): number | null {
  const { wallGrid, tileWidth, tileHeight } = grid;
  const rows = wallGrid.length;
  const cols = rows > 0 ? wallGrid[0]!.length : 0;
  if (rows === 0 || cols === 0) return null;

  const dx = x1 - x0;
  const dy = y1 - y0;
  const dist = Math.hypot(dx, dy);
  if (dist === 0) return null;

  let col = Math.floor(x0 / tileWidth);
  let row = Math.floor(y0 / tileHeight);

  const stepCol = dx > 0 ? 1 : dx < 0 ? -1 : 0;
  const stepRow = dy > 0 ? 1 : dy < 0 ? -1 : 0;

  const tDeltaX = dx !== 0 ? Math.abs(tileWidth / dx) : Infinity;
  const tDeltaY = dy !== 0 ? Math.abs(tileHeight / dy) : Infinity;

  const nextBoundaryX = stepCol > 0 ? (col + 1) * tileWidth : col * tileWidth;
  const nextBoundaryY = stepRow > 0 ? (row + 1) * tileHeight : row * tileHeight;

  let tMaxX = dx !== 0 ? Math.abs((nextBoundaryX - x0) / dx) : Infinity;
  let tMaxY = dy !== 0 ? Math.abs((nextBoundaryY - y0) / dy) : Infinity;

  const isWallAt = (c: number, r: number): boolean => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return true; // out of bounds treated as solid
    return wallGrid[r]![c]!;
  };

  if (isWallAt(col, row)) return 0;

  // t is normalized [0,1] along the (x0,y0)->(x1,y1) segment.
  let t = 0;
  while (t < 1) {
    if (tMaxX < tMaxY) {
      t = tMaxX;
      col += stepCol;
      tMaxX += tDeltaX;
    } else {
      t = tMaxY;
      row += stepRow;
      tMaxY += tDeltaY;
    }
    if (t >= 1) return null;
    if (isWallAt(col, row)) return t * dist;
  }
  return null;
}

/** True if any wall lies on the straight segment between the two points. */
export function wallBetween(grid: RaycastGrid, x0: number, y0: number, x1: number, y1: number): boolean {
  return raymarch(grid, x0, y0, x1, y1) !== null;
}

export interface RayHit {
  x: number;
  y: number;
  distance: number;
}

/** Casts a single ray of length `maxDistance` at `angleDeg`; returns the hit point (wall or max range). */
export function castRay(grid: RaycastGrid, x0: number, y0: number, angleDeg: number, maxDistance: number): RayHit {
  const rad = (angleDeg * Math.PI) / 180;
  const x1 = x0 + Math.cos(rad) * maxDistance;
  const y1 = y0 + Math.sin(rad) * maxDistance;
  const hitDist = raymarch(grid, x0, y0, x1, y1);
  const d = hitDist ?? maxDistance;
  return { x: x0 + Math.cos(rad) * d, y: y0 + Math.sin(rad) * d, distance: d };
}
