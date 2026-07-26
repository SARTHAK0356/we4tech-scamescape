/**
 * Pure grid A* (GDD §13.2: chase re-path @300ms). 4-directional (no diagonal
 * cutting through wall corners — matches Arcade AABB movement elsewhere in
 * the project). Operates on the same `wallGrid: boolean[][]` as everything
 * else in M3; no Phaser imports.
 */

import type { GridCell } from '@/utils/mazeGraph';

interface AStarNode {
  cell: GridCell;
  g: number;
  f: number;
  parent: AStarNode | null;
}

function key(c: GridCell): string {
  return `${c.col},${c.row}`;
}

function heuristic(a: GridCell, b: GridCell): number {
  return Math.abs(a.col - b.col) + Math.abs(a.row - b.row);
}

const DIRS: readonly [number, number][] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

/** Finds a shortest 4-directional path from `start` to `goal`, or null if unreachable. Endpoints inclusive. */
export function findPath(
  wallGrid: readonly (readonly boolean[])[],
  start: GridCell,
  goal: GridCell,
): GridCell[] | null {
  const rows = wallGrid.length;
  const cols = rows > 0 ? wallGrid[0]!.length : 0;

  const inBounds = (c: GridCell): boolean => c.row >= 0 && c.row < rows && c.col >= 0 && c.col < cols;
  const isWalkable = (c: GridCell): boolean => inBounds(c) && !wallGrid[c.row]![c.col]!;

  if (!isWalkable(start) || !isWalkable(goal)) return null;
  if (start.col === goal.col && start.row === goal.row) return [start];

  const open = new Map<string, AStarNode>();
  const closed = new Set<string>();
  const startNode: AStarNode = { cell: start, g: 0, f: heuristic(start, goal), parent: null };
  open.set(key(start), startNode);

  while (open.size > 0) {
    let current: AStarNode | null = null;
    for (const node of open.values()) {
      if (current === null || node.f < current.f) current = node;
    }
    if (!current) break;

    if (current.cell.col === goal.col && current.cell.row === goal.row) {
      const path: GridCell[] = [];
      let n: AStarNode | null = current;
      while (n) {
        path.unshift(n.cell);
        n = n.parent;
      }
      return path;
    }

    open.delete(key(current.cell));
    closed.add(key(current.cell));

    for (const [dc, dr] of DIRS) {
      const neighbor: GridCell = { col: current.cell.col + dc, row: current.cell.row + dr };
      if (!isWalkable(neighbor) || closed.has(key(neighbor))) continue;
      const g = current.g + 1;
      const existing = open.get(key(neighbor));
      if (existing && g >= existing.g) continue;
      const node: AStarNode = { cell: neighbor, g, f: g + heuristic(neighbor, goal), parent: current };
      open.set(key(neighbor), node);
    }
  }

  return null;
}

export function pixelToGrid(x: number, y: number, tileWidth: number, tileHeight: number): GridCell {
  return { col: Math.floor(x / tileWidth), row: Math.floor(y / tileHeight) };
}

export function gridToPixelCenter(cell: GridCell, tileWidth: number, tileHeight: number): { x: number; y: number } {
  return { x: cell.col * tileWidth + tileWidth / 2, y: cell.row * tileHeight + tileHeight / 2 };
}
