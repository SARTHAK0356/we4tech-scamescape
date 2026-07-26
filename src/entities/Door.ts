/**
 * Door (GDD §7.5). Internal doors physically gate a corridor until opened by
 * a switch. The exit door is a destination, not an obstacle — GDD describes
 * it purely in terms of interaction ("interacting with all keys collected
 * launches the Quiz Scene"), so it never blocks movement; its "locked" state
 * is enforced by interaction logic, not collision.
 */

import Phaser from 'phaser';
import { DOOR_TEXTURE_KEYS } from '@/utils/textureKeys';
import type { DoorKind } from '@/types/tiled';

export type { DoorKind };

export class Door extends Phaser.Physics.Arcade.Sprite {
  readonly doorId: string;
  readonly kind: DoorKind;
  private open = false;

  constructor(scene: Phaser.Scene, x: number, y: number, doorId: string, kind: DoorKind) {
    super(scene, x, y, DOOR_TEXTURE_KEYS.locked);
    this.doorId = doorId;
    this.kind = kind;
    scene.add.existing(this);
    scene.physics.add.existing(this);
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setImmovable(true);
    body.moves = false;
    body.setAllowGravity(false);
    this.setDepth(40);
    this.setOpen(kind === 'exit');
  }

  setOpen(open: boolean): void {
    this.open = open;
    this.setTexture(open ? DOOR_TEXTURE_KEYS.unlocked : DOOR_TEXTURE_KEYS.locked);
    const body = this.body as Phaser.Physics.Arcade.Body;
    // Exit doors never block movement (see class doc); internal doors toggle with `open`.
    body.checkCollision.none = this.kind === 'exit' ? true : open;
  }

  isOpen(): boolean {
    return this.open;
  }
}
