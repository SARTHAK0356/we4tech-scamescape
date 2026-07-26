/**
 * Knowledge Key pickup (GDD §7.8): bob + glow pulse, auto-collected on overlap
 * (no Interact press needed — collectibles differ from doors/switches).
 */

import Phaser from 'phaser';
import { KEY_TEXTURE_KEY } from '@/utils/textureKeys';

export class KnowledgeKey extends Phaser.Physics.Arcade.Sprite {
  readonly keyId: string;
  private collected = false;

  constructor(scene: Phaser.Scene, x: number, y: number, keyId: string) {
    super(scene, x, y, KEY_TEXTURE_KEY);
    this.keyId = keyId;
    scene.add.existing(this);
    scene.physics.add.existing(this);
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setAllowGravity(false);
    body.moves = false;
    this.setDepth(60);

    scene.tweens.add({ targets: this, y: y - 6, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    scene.tweens.add({ targets: this, scale: 1.15, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }

  /** Idempotent — returns false if already collected, so a duplicate overlap frame is a no-op. */
  collect(): boolean {
    if (this.collected) return false;
    this.collected = true;
    (this.body as Phaser.Physics.Arcade.Body).enable = false;
    this.scene.tweens.killTweensOf(this);
    this.scene.tweens.add({
      targets: this,
      alpha: 0,
      scale: 1.6,
      duration: 200,
      onComplete: () => this.destroy(),
    });
    return true;
  }
}
