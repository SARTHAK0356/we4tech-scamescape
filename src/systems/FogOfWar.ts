/**
 * Explorer-mode fog of war (GDD §7.6, §9). A world-space RenderTexture filled
 * with near-black each frame, with a soft radial "reveal" brush erased at the
 * player position — so the player sees only a small radius around themselves
 * and must navigate the maze by caution and memory. Guided mode never creates
 * this (full visibility).
 *
 * v1 is a plain circular reveal (per GDD: "circular reveal is acceptable for
 * v1; wall-aware shadowcasting is a stretch goal"). Persistent "memory fog" of
 * visited tiles is likewise deferred (see docs/REVIEW-LATER.md).
 *
 * Depth is above all world objects (entities, vision cones, interact prompt)
 * but the DOM HUD/UI is a separate layer entirely, so it's never occluded.
 */

import Phaser from 'phaser';
import { generateFogBrush } from '@/utils/placeholderArt';
import { FOG_BRUSH_KEY } from '@/utils/textureKeys';

/** Near-black with a faint green cast, matching the Matrix UI theme. */
const FOG_COLOR = 0x03080a;
const FOG_ALPHA = 0.94;
const FOG_DEPTH = 200;

export class FogOfWar {
  private readonly rt: Phaser.GameObjects.RenderTexture;
  private readonly brushOffset: number;

  constructor(scene: Phaser.Scene, mapWidthPx: number, mapHeightPx: number, revealRadiusPx: number) {
    // Regenerate the brush at this level's reveal radius (cheap, and radius is fixed per mode).
    if (scene.textures.exists(FOG_BRUSH_KEY)) scene.textures.remove(FOG_BRUSH_KEY);
    generateFogBrush(scene, revealRadiusPx);
    this.brushOffset = revealRadiusPx;

    this.rt = scene.add
      .renderTexture(0, 0, mapWidthPx, mapHeightPx)
      .setOrigin(0, 0)
      .setDepth(FOG_DEPTH)
      .setScrollFactor(1); // world-space: scrolls with the camera, always covering the map
  }

  /** Redraw the fog and cut the reveal hole at the player (call each frame). */
  update(playerX: number, playerY: number): void {
    this.rt.clear();
    this.rt.fill(FOG_COLOR, FOG_ALPHA);
    this.rt.erase(FOG_BRUSH_KEY, playerX - this.brushOffset, playerY - this.brushOffset);
  }

  destroy(): void {
    this.rt.destroy();
  }
}
