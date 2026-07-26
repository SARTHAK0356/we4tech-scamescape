/**
 * Checkpoints (GDD §7.3): glowing floor pads, auto-activate on touch,
 * respawn-on-catch anchor. No health/lives — activation only restores the
 * position anchor, nothing else to manage.
 */

import Phaser from 'phaser';
import { CHECKPOINT_TEXTURE_KEY } from '@/utils/textureKeys';

export class CheckpointSystem {
  private activatedIds = new Set<string>();
  private lastCheckpoint: { x: number; y: number };

  constructor(
    private scene: Phaser.Scene,
    defaultSpawn: { x: number; y: number },
  ) {
    this.lastCheckpoint = { ...defaultSpawn };
  }

  spawn(id: string, x: number, y: number, player: Phaser.Physics.Arcade.Sprite): void {
    const sprite = this.scene.physics.add.sprite(x, y, CHECKPOINT_TEXTURE_KEY).setDepth(20).setAlpha(0.6);
    const body = sprite.body as Phaser.Physics.Arcade.Body;
    body.setAllowGravity(false);
    body.moves = false;
    this.scene.physics.add.overlap(player, sprite, () => this.activate(id, x, y, sprite));
  }

  getRespawnPoint(): { x: number; y: number } {
    return this.lastCheckpoint;
  }

  respawn(player: Phaser.Physics.Arcade.Sprite): void {
    const { x, y } = this.lastCheckpoint;
    player.setPosition(x, y);
    (player.body as Phaser.Physics.Arcade.Body).setVelocity(0, 0);
  }

  private activate(id: string, x: number, y: number, sprite: Phaser.Physics.Arcade.Sprite): void {
    if (this.activatedIds.has(id)) return;
    this.activatedIds.add(id);
    this.lastCheckpoint = { x, y };
    sprite.setAlpha(1);
    this.scene.tweens.add({ targets: sprite, scale: 1.3, duration: 150, yoyo: true });
  }
}
