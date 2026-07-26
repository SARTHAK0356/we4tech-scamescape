/**
 * Angler bot (GDD §13.2): a static sweeper — never patrols along waypoints,
 * instead rotates its vision cone back and forth across a fixed arc.
 * Variant tuning (`sweepDegPerSec`, `arcDeg`, `facingDeg`) comes from the
 * Tiled enemy object's custom properties, carried through as
 * `EnemySpawnBlueprint.params`.
 */

import Phaser from 'phaser';
import { Enemy } from '@/entities/Enemy';
import { ENEMY_TEXTURE_KEYS } from '@/utils/textureKeys';
import type { DifficultyConfig } from '@/config/difficulty';
import type { PatrolBlueprint } from '@/types/tiled';
import type { RaycastGrid } from '@/utils/raycast';

export class AnglerBot extends Enemy {
  private readonly sweepDegPerSec: number;
  private readonly arcDeg: number;
  private readonly baseFacingDeg: number;
  private sweepDir: 1 | -1 = 1;
  private sweepOffsetDeg = 0;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    enemyId: string,
    patrol: PatrolBlueprint | undefined,
    grid: RaycastGrid,
    difficulty: DifficultyConfig,
    params: Record<string, string | number | boolean>,
  ) {
    super(scene, x, y, enemyId, ENEMY_TEXTURE_KEYS.angler, patrol, grid, difficulty);
    this.sweepDegPerSec = typeof params.sweepDegPerSec === 'number' ? params.sweepDegPerSec : 30;
    this.arcDeg = typeof params.arcDeg === 'number' ? params.arcDeg : 120;
    this.baseFacingDeg = typeof params.facingDeg === 'number' ? params.facingDeg : 90;
    this.facingDeg = this.baseFacingDeg;
  }

  protected override patrolBehavior(body: Phaser.Physics.Arcade.Body, deltaMs: number): void {
    body.setVelocity(0, 0);
    const halfArc = this.arcDeg / 2;
    this.sweepOffsetDeg += this.sweepDir * this.sweepDegPerSec * (deltaMs / 1000);
    if (this.sweepOffsetDeg > halfArc) {
      this.sweepOffsetDeg = halfArc;
      this.sweepDir = -1;
    } else if (this.sweepOffsetDeg < -halfArc) {
      this.sweepOffsetDeg = -halfArc;
      this.sweepDir = 1;
    }
    this.facingDeg = this.baseFacingDeg + this.sweepOffsetDeg;
  }
}
