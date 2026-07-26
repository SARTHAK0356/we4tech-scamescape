/**
 * Pure geometry helpers — no Phaser imports, Vitest-covered directly.
 * Used by InputSystem (movement normalization) and InteractionSystem (nearest-target pick).
 */

export interface Vec2 {
  x: number;
  y: number;
}

export function distance(x1: number, y1: number, x2: number, y2: number): number {
  return Math.hypot(x2 - x1, y2 - y1);
}

/** Returns a unit vector in the same direction, or {0,0} if the input is zero-length. */
export function normalize(x: number, y: number): Vec2 {
  const len = Math.hypot(x, y);
  if (len === 0) return { x: 0, y: 0 };
  return { x: x / len, y: y / len };
}

/** Signed angular distance from `a` to `b` (degrees), normalized to (-180, 180]. */
export function angleDiff(a: number, b: number): number {
  let diff = (b - a) % 360;
  if (diff > 180) diff -= 360;
  if (diff <= -180) diff += 360;
  return diff;
}

/** 8-direction facing collapsed to the 4 base cardinal animations (GDD §7.1: diagonals reuse nearest cardinal). */
export type Facing = 'down' | 'up' | 'left' | 'right';

export function pickFacing(x: number, y: number, fallback: Facing = 'down'): Facing {
  if (x === 0 && y === 0) return fallback;
  return Math.abs(x) > Math.abs(y) ? (x > 0 ? 'right' : 'left') : y > 0 ? 'down' : 'up';
}

export interface Positioned {
  x: number;
  y: number;
}

/** Nearest item to (px,py) within radius, or null. Ties broken by array order (first wins). */
export function findNearestInRange<T extends Positioned>(
  items: readonly T[],
  px: number,
  py: number,
  radius: number,
): T | null {
  let best: T | null = null;
  let bestDist = Infinity;
  for (const item of items) {
    const d = distance(px, py, item.x, item.y);
    if (d <= radius && d < bestDist) {
      best = item;
      bestDist = d;
    }
  }
  return best;
}
