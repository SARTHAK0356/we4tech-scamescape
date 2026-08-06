/**
 * On-canvas touch joystick (GDD §7.1: left-bottom, 96 px radius, repositionable).
 * Lightweight custom implementation (~GDD's "or ~120-line custom" option) —
 * avoids pulling in a third-party plugin for a single control.
 */

import Phaser from 'phaser';
import { normalize, type Vec2 } from '@/utils/geometry';
import { PALETTE } from '@/utils/textureKeys';

const BASE_RADIUS = 96;
const THUMB_RADIUS = 40;
const MARGIN = 24;

export class VirtualJoystick {
  private base: Phaser.GameObjects.Arc;
  private thumb: Phaser.GameObjects.Arc;
  private pointerId: number | null = null;
  private vector: Vec2 = { x: 0, y: 0 };
  private centerX: number;
  private centerY: number;

  constructor(
    private scene: Phaser.Scene,
    side: 'left' | 'right' = 'left',
    scale: number = 1,
  ) {
    const { width, height } = scene.scale;
    const r = BASE_RADIUS * scale;
    this.centerX = side === 'left' ? MARGIN + r : width - MARGIN - r;
    this.centerY = height - MARGIN - r;

    this.base = scene.add
      .circle(this.centerX, this.centerY, r, PALETTE.wall, 0.35)
      .setScrollFactor(0)
      .setDepth(1000)
      .setStrokeStyle(2, PALETTE.accent, 0.5);
    this.thumb = scene.add
      .circle(this.centerX, this.centerY, THUMB_RADIUS * scale, PALETTE.accentBright, 0.6)
      .setScrollFactor(0)
      .setDepth(1001);

    scene.input.on('pointerdown', this.onPointerDown, this);
    scene.input.on('pointermove', this.onPointerMove, this);
    scene.input.on('pointerup', this.onPointerUp, this);
    scene.input.on('pointerupoutside', this.onPointerUp, this);
  }

  /**
   * Drops any held direction and re-centres the thumb.
   *
   * Needed because pausing the scene (a Knowledge Card, the pause menu) stops
   * pointer events reaching us while a touch is still down: the last vector
   * would survive the pause and the player would keep walking on resume until
   * they touched the stick again.
   */
  reset(): void {
    this.pointerId = null;
    this.vector = { x: 0, y: 0 };
    this.thumb.setPosition(this.centerX, this.centerY);
  }

  private withinBase(x: number, y: number): boolean {
    return Phaser.Math.Distance.Between(x, y, this.centerX, this.centerY) <= this.base.radius * 1.4;
  }

  private onPointerDown(pointer: Phaser.Input.Pointer): void {
    if (this.pointerId !== null) return; // already tracking a touch
    if (!this.withinBase(pointer.x, pointer.y)) return;
    this.pointerId = pointer.id;
    this.updateFromPointer(pointer);
  }

  private onPointerMove(pointer: Phaser.Input.Pointer): void {
    if (pointer.id !== this.pointerId) return;
    this.updateFromPointer(pointer);
  }

  private onPointerUp(pointer: Phaser.Input.Pointer): void {
    if (pointer.id !== this.pointerId) return;
    this.pointerId = null;
    this.vector = { x: 0, y: 0 };
    this.thumb.setPosition(this.centerX, this.centerY);
  }

  private updateFromPointer(pointer: Phaser.Input.Pointer): void {
    const dx = pointer.x - this.centerX;
    const dy = pointer.y - this.centerY;
    const dist = Math.min(Math.hypot(dx, dy), this.base.radius);
    const dir = normalize(dx, dy);
    this.thumb.setPosition(this.centerX + dir.x * dist, this.centerY + dir.y * dist);
    // Dead zone near center avoids drift from finger jitter.
    this.vector = dist > this.base.radius * 0.15 ? dir : { x: 0, y: 0 };
  }

  getVector(): Vec2 {
    return this.vector;
  }

  destroy(): void {
    this.scene.input.off('pointerdown', this.onPointerDown, this);
    this.scene.input.off('pointermove', this.onPointerMove, this);
    this.scene.input.off('pointerup', this.onPointerUp, this);
    this.scene.input.off('pointerupoutside', this.onPointerUp, this);
    this.base.destroy();
    this.thumb.destroy();
  }
}
