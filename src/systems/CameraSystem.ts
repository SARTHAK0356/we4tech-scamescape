/**
 * Follow-cam (GDD §7.7): smooth lerp, deadzone, bounds clamped to the map.
 * Bounds maths lives in `utils/cameraBounds.ts` so it stays unit-testable
 * without dragging Phaser into the node test environment.
 */

import Phaser from 'phaser';
import { centeredBounds } from '@/utils/cameraBounds';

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
    // Maps smaller than the viewport get centred instead of pinned to the
    // top-left corner; larger maps scroll exactly as before.
    const x = centeredBounds(mapWidthPx, cam.width);
    const y = centeredBounds(mapHeightPx, cam.height);
    cam.setBounds(x.origin, y.origin, x.size, y.size);
    cam.startFollow(target, true, LERP, LERP);
    cam.setDeadzone(DEADZONE_W, DEADZONE_H);
  }
}
