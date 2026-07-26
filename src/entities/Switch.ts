/**
 * Switch (GDD §7.5): toggle (stays) or timed (auto-closes) — opens a target
 * door. Entity itself stays dumb (visual state only); the open/close
 * orchestration (including the timed auto-close) lives in GameScene, which
 * owns the scene timer and the Door registry.
 */

import Phaser from 'phaser';
import { SWITCH_TEXTURE_KEY } from '@/utils/textureKeys';
import type { SwitchKind } from '@/types/tiled';

export type { SwitchKind };

export class SwitchEntity extends Phaser.GameObjects.Sprite {
  readonly switchId: string;
  readonly kind: SwitchKind;
  readonly targetDoorId: string;

  constructor(scene: Phaser.Scene, x: number, y: number, switchId: string, kind: SwitchKind, targetDoorId: string) {
    super(scene, x, y, SWITCH_TEXTURE_KEY);
    this.switchId = switchId;
    this.kind = kind;
    this.targetDoorId = targetDoorId;
    scene.add.existing(this);
    this.setDepth(45);
  }

  setActiveVisual(active: boolean): void {
    this.setTint(active ? 0x19b5a3 : 0xffffff);
  }
}
