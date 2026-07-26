/**
 * Player controller (GDD §7.1): grid-authored map, free (non-tile-snapped) movement.
 * 20×20 hitbox inside a 28 px sprite, instant start/stop, no acceleration curve.
 */

import Phaser from 'phaser';
import { pickFacing, type Facing, type Vec2 } from '@/utils/geometry';
import { PLAYER_TEXTURE_KEYS } from '@/utils/textureKeys';

const HITBOX_SIZE = 20;

export class Player extends Phaser.Physics.Arcade.Sprite {
  private facing: Facing = 'down';

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, PLAYER_TEXTURE_KEYS.down);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(HITBOX_SIZE, HITBOX_SIZE);
    body.setOffset((this.width - HITBOX_SIZE) / 2, (this.height - HITBOX_SIZE) / 2);
    body.setMaxVelocity(400, 400);
  }

  /** Apply one frame of movement intent (already-normalized vector × speed from config/difficulty.ts). */
  applyIntent(move: Vec2, speedPxPerSec: number): void {
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(move.x * speedPxPerSec, move.y * speedPxPerSec);

    if (move.x !== 0 || move.y !== 0) {
      const next = pickFacing(move.x, move.y, this.facing);
      if (next !== this.facing) {
        this.facing = next;
        this.setTexture(PLAYER_TEXTURE_KEYS[next]);
      }
    }
  }

  getFacing(): Facing {
    return this.facing;
  }
}
