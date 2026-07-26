/**
 * Pure line-of-sight test (GDD §13.2): distance + facing-cone + wall occlusion.
 * No Phaser imports — cone *rendering* (wall-clipped Graphics) is a separate,
 * Phaser-coupled concern that consumes `castRay` directly in entities/Enemy.ts.
 */

import { angleDiff } from '@/utils/geometry';
import { wallBetween, type RaycastGrid } from '@/utils/raycast';

export interface VisionActor {
  x: number;
  y: number;
}

export interface VisionCone {
  /** Direction the enemy currently faces, degrees (0 = +x, 90 = +y, screen convention). */
  facingDeg: number;
  /** Full arc width, degrees. */
  angleDeg: number;
  /** Range, in tiles. */
  rangeTiles: number;
}

function angleToDeg(from: VisionActor, to: VisionActor): number {
  return (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
}

/** True if `target` is within range, within the facing cone, and not wall-occluded. */
export function canSee(grid: RaycastGrid, observer: VisionActor, cone: VisionCone, target: VisionActor): boolean {
  const rangePx = cone.rangeTiles * grid.tileWidth;
  const dist = Math.hypot(target.x - observer.x, target.y - observer.y);
  if (dist > rangePx) return false;

  const bearing = angleToDeg(observer, target);
  if (Math.abs(angleDiff(cone.facingDeg, bearing)) > cone.angleDeg / 2) return false;

  return !wallBetween(grid, observer.x, observer.y, target.x, target.y);
}
