/**
 * Pure alert broadcast (GDD §13.2: Explorer-mode CHASE recruits nearby
 * enemies). No Phaser imports — GameScene/Enemy glue calls this and applies
 * the resulting FSM transitions.
 */

export interface AlertCandidate {
  id: string;
  x: number;
  y: number;
  /** Enemies already chasing/searching are not re-recruited. */
  recruitable: boolean;
}

/**
 * Picks up to `maxResponders` recruitable enemies within `radiusPx` of the
 * alert source, nearest first. `excludeId` is the alerting enemy itself.
 */
export function broadcastAlert(
  candidates: readonly AlertCandidate[],
  sourceX: number,
  sourceY: number,
  radiusPx: number,
  maxResponders: number,
  excludeId: string,
): string[] {
  return candidates
    .filter((c) => c.id !== excludeId && c.recruitable)
    .map((c) => ({ id: c.id, dist: Math.hypot(c.x - sourceX, c.y - sourceY) }))
    .filter((c) => c.dist <= radiusPx)
    .sort((a, b) => a.dist - b.dist)
    .slice(0, maxResponders)
    .map((c) => c.id);
}
