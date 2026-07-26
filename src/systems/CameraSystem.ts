/**
 * Follow-cam (GDD §7.7): smooth lerp, deadzone, bounds clamped to the map.
 */

import Phaser from 'phaser';

const LERP = 0.12;
const DEADZONE_W = 80;
const DEADZONE_H = 60;

export class CameraSystem {
  constructor(private scene: Phaser.Scene) {}

  followPlayer(
    target: Phaser.GameObjects.GameObject,
    mapWidthPx: number,
    mapHeightPx: number,
  ): void {
    const cam = this.scene.cameras.main;
    cam.setBounds(0, 0, mapWidthPx, mapHeightPx);
    cam.startFollow(target, true, LERP, LERP);
    cam.setDeadzone(DEADZONE_W, DEADZONE_H);
  }
}
