/**
 * Caller bot (GDD §13.2): a noise-based detector — patrols normally, but
 * additionally "hears" the player within `enemyConfig.hearingRadiusTiles`
 * regardless of line of sight, when the active difficulty mode has
 * `enemy.hearingEnabled` (Explorer). Detection then proceeds through the
 * normal FSM (SUSPICIOUS build-up), not an instant CHASE — hearing just
 * substitutes for vision as the trigger.
 */

import { Enemy, type EnemyTickContext } from '@/entities/Enemy';
import { distance } from '@/utils/geometry';
import { enemyConfig } from '@/config/enemyConfig';

export class CallerBot extends Enemy {
  protected override checkHearing(ctx: EnemyTickContext): boolean {
    if (!this.difficulty.enemy.hearingEnabled) return false;
    if (this.fsm.mode === 'CHASE') return false;
    const d = distance(this.x, this.y, ctx.playerX, ctx.playerY);
    return d <= enemyConfig.hearingRadiusTiles * this.grid.tileWidth;
  }
}
