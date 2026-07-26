/**
 * Pure maze-topology helpers derived from the same `wallGrid` the loader
 * produces. Used by the SEARCH state (GDD §13.2) to pick plausible nearby
 * spots to check after losing the player, instead of searching blindly.
 */

export interface GridCell {
  col: number;
  row: number;
}

/**
 * A "junction" is a floor cell with 3+ open (non-wall) orthogonal neighbors —
 * i.e. a branch point, not a corridor-through cell (2 open, opposite sides)
 * or a dead end (1 open). Corners (2 open, adjacent sides) also count, since
 * they're decision points for a searching enemy.
 */
export function computeJunctions(wallGrid: readonly (readonly boolean[])[]): GridCell[] {
  const rows = wallGrid.length;
  const cols = rows > 0 ? wallGrid[0]!.length : 0;
  const junctions: GridCell[] = [];

  const isOpen = (c: number, r: number): boolean => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
    return !wallGrid[r]![c]!;
  };

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (!isOpen(col, row)) continue;
      const neighbors = [isOpen(col + 1, row), isOpen(col - 1, row), isOpen(col, row + 1), isOpen(col, row - 1)];
      const openCount = neighbors.filter(Boolean).length;
      if (openCount < 2) continue; // dead end
      if (openCount === 2) {
        const [right, left, down, up] = neighbors;
        const isStraightCorridor = (right && left && !down && !up) || (down && up && !right && !left);
        if (isStraightCorridor) continue;
      }
      junctions.push({ col, row });
    }
  }
  return junctions;
}

/** Junctions within `radiusTiles` (Chebyshev) of a cell — SEARCH state's candidate pool. */
export function junctionsNear(
  junctions: readonly GridCell[],
  center: GridCell,
  radiusTiles: number,
): GridCell[] {
  return junctions.filter(
    (j) => Math.abs(j.col - center.col) <= radiusTiles && Math.abs(j.row - center.row) <= radiusTiles,
  );
}
