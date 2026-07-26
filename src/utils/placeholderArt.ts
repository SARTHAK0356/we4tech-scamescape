/**
 * Procedurally generates greybox textures so gameplay systems are provable
 * before real art exists (GDD §18 sourcing plan: Kenney CC0 greybox → real
 * art later). All colors pull from the §18 palette. See docs/REVIEW-LATER.md
 * — replaced wholesale once real sprite sheets land (M7 content push).
 *
 * Phaser-dependent — keep pure constants in utils/textureKeys.ts instead.
 */

import Phaser from 'phaser';
import {
  CHECKPOINT_TEXTURE_KEY,
  DOOR_TEXTURE_KEYS,
  ENEMY_TEXTURE_KEYS,
  FIREWALL_TEXTURE_KEY,
  FOG_BRUSH_KEY,
  KEY_TEXTURE_KEY,
  LEVER_TEXTURE_KEY,
  PALETTE,
  PLAYER_TEXTURE_KEYS,
  TILESET_KEY,
} from '@/utils/textureKeys';

export {
  PALETTE,
  PLAYER_TEXTURE_KEYS,
  TILESET_KEY,
  TILE_INDEX,
  LEVER_TEXTURE_KEY,
  KEY_TEXTURE_KEY,
  DOOR_TEXTURE_KEYS,
  SWITCH_TEXTURE_KEY,
  CHECKPOINT_TEXTURE_KEY,
  FIREWALL_TEXTURE_KEY,
  ENEMY_TEXTURE_KEYS,
  VISION_CONE_COLORS,
  FOG_BRUSH_KEY,
} from '@/utils/textureKeys';

const PLAYER_SIZE = 28;

/** Player: teal rounded body + a white wedge pointing in the facing direction (GDD §7.9 idle/walk stand-in). */
export function generatePlayerTextures(scene: Phaser.Scene): void {
  const dirs: Record<keyof typeof PLAYER_TEXTURE_KEYS, number> = {
    down: 90,
    up: -90,
    left: 180,
    right: 0,
  };
  for (const [dir, angleDeg] of Object.entries(dirs)) {
    const key = PLAYER_TEXTURE_KEYS[dir as keyof typeof PLAYER_TEXTURE_KEYS];
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    const r = PLAYER_SIZE / 2;
    g.fillStyle(PALETTE.teal, 1);
    g.fillCircle(r, r, r);
    g.lineStyle(2, PALETTE.ink, 1);
    g.strokeCircle(r, r, r - 1);

    const angle = Phaser.Math.DegToRad(angleDeg);
    const tipX = r + Math.cos(angle) * (r - 3);
    const tipY = r + Math.sin(angle) * (r - 3);
    const baseAngle1 = angle + Phaser.Math.DegToRad(140);
    const baseAngle2 = angle - Phaser.Math.DegToRad(140);
    g.fillStyle(PALETTE.paper, 1);
    g.fillTriangle(
      tipX,
      tipY,
      r + Math.cos(baseAngle1) * 4,
      r + Math.sin(baseAngle1) * 4,
      r + Math.cos(baseAngle2) * 4,
      r + Math.sin(baseAngle2) * 4,
    );

    g.generateTexture(key, PLAYER_SIZE, PLAYER_SIZE);
    g.destroy();
  }
}

/** 2-frame tileset (floor, wall) laid out side by side so Tilemap.addTilesetImage slices it automatically. */
export function generateTileset(scene: Phaser.Scene, tileSize: number): void {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);

  // Frame 0: floor
  g.fillStyle(PALETTE.paper, 1);
  g.fillRect(0, 0, tileSize, tileSize);
  g.lineStyle(1, 0xd8dee9, 1);
  g.strokeRect(0.5, 0.5, tileSize - 1, tileSize - 1);

  // Frame 1: wall (darkest value in scene, per GDD §18)
  g.fillStyle(PALETTE.ink, 1);
  g.fillRect(tileSize, 0, tileSize, tileSize);
  g.lineStyle(1, 0x343a52, 1);
  g.strokeRect(tileSize + 0.5, 0.5, tileSize - 1, tileSize - 1);

  g.generateTexture(TILESET_KEY, tileSize * 2, tileSize);
  g.destroy();
}

/** Placeholder interactable prop (amber = "interactable" language, GDD §7.5). */
export function generateLeverTexture(scene: Phaser.Scene): void {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  const size = 24;
  g.fillStyle(PALETTE.amber, 1);
  g.fillRoundedRect(0, 0, size, size, 4);
  g.lineStyle(2, PALETTE.ink, 1);
  g.strokeRoundedRect(1, 1, size - 2, size - 2, 4);
  g.generateTexture(LEVER_TEXTURE_KEY, size, size);
  g.destroy();
}

/** Knowledge Key: amber diamond (GDD §7.8: bob + glow pulse applied by the entity itself). */
export function generateKeyTexture(scene: Phaser.Scene): void {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  const size = 22;
  const half = size / 2;
  g.fillStyle(PALETTE.amber, 1);
  g.fillPoints(
    [
      { x: half, y: 0 },
      { x: size, y: half },
      { x: half, y: size },
      { x: 0, y: half },
    ],
    true,
  );
  g.lineStyle(2, PALETTE.ink, 1);
  g.strokePoints(
    [
      { x: half, y: 1 },
      { x: size - 1, y: half },
      { x: half, y: size - 1 },
      { x: 1, y: half },
    ],
    true,
  );
  g.generateTexture(KEY_TEXTURE_KEY, size, size);
  g.destroy();
}

/** Door: locked (coral, closed padlock look) vs unlocked (teal, open) — GDD §7.5. */
export function generateDoorTextures(scene: Phaser.Scene, tileSize: number): void {
  const draw = (key: string, color: number, openGap: boolean): void => {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(color, 1);
    if (openGap) {
      g.fillRect(0, 0, tileSize * 0.3, tileSize);
      g.fillRect(tileSize * 0.7, 0, tileSize * 0.3, tileSize);
    } else {
      g.fillRect(0, 0, tileSize, tileSize);
    }
    g.lineStyle(2, PALETTE.ink, 1);
    g.strokeRect(1, 1, tileSize - 2, tileSize - 2);
    g.generateTexture(key, tileSize, tileSize);
    g.destroy();
  };
  draw(DOOR_TEXTURE_KEYS.locked, PALETTE.coral, false);
  draw(DOOR_TEXTURE_KEYS.unlocked, PALETTE.teal, true);
}

/** Checkpoint pad: teal ring on the floor (GDD §7.3: glowing floor pads). */
export function generateCheckpointTexture(scene: Phaser.Scene, tileSize: number): void {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  const r = tileSize * 0.4;
  g.lineStyle(4, PALETTE.teal, 1);
  g.strokeCircle(tileSize / 2, tileSize / 2, r);
  g.generateTexture(CHECKPOINT_TEXTURE_KEY, tileSize, tileSize);
  g.destroy();
}

/** Firewall beam: thin coral bar; phase (safe/warning/active) is applied at runtime via alpha/tint. */
export function generateFirewallTexture(scene: Phaser.Scene): void {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  const w = 30;
  const h = 8;
  g.fillStyle(PALETTE.coral, 1);
  g.fillRect(0, 0, w, h);
  g.generateTexture(FIREWALL_TEXTURE_KEY, w, h);
  g.destroy();
}

/** Enemy body: coral square with a variant-colored visor stripe (violet/sky) so bot types are distinguishable at a glance. */
export function generateEnemyTextures(scene: Phaser.Scene): void {
  const size = 26;
  const visorColors: Record<keyof typeof ENEMY_TEXTURE_KEYS, number> = {
    patrol: PALETTE.coral,
    angler: PALETTE.violet,
    caller: PALETTE.sky,
  };
  for (const [variant, visor] of Object.entries(visorColors)) {
    const key = ENEMY_TEXTURE_KEYS[variant as keyof typeof ENEMY_TEXTURE_KEYS];
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(PALETTE.ink, 1);
    g.fillRoundedRect(0, 0, size, size, 6);
    g.lineStyle(2, visor, 1);
    g.strokeRoundedRect(1, 1, size - 2, size - 2, 6);
    g.fillStyle(visor, 1);
    g.fillRect(size * 0.2, size * 0.4, size * 0.6, size * 0.2);
    g.generateTexture(key, size, size);
    g.destroy();
  }
}

/**
 * Soft radial reveal brush for the Explorer fog-of-war (GDD §7.6): opaque
 * center fading to fully transparent at the edge, so erasing it into the fog
 * RenderTexture leaves a gradient-edged hole rather than a hard circle.
 * `radiusPx` is the fog reveal radius; the texture is 2r×2r.
 */
export function generateFogBrush(scene: Phaser.Scene, radiusPx: number): void {
  const size = Math.ceil(radiusPx * 2);
  const canvasTex = scene.textures.createCanvas(FOG_BRUSH_KEY, size, size);
  if (!canvasTex) return;
  const ctx = canvasTex.getContext();
  const grad = ctx.createRadialGradient(radiusPx, radiusPx, 0, radiusPx, radiusPx, radiusPx);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.55, 'rgba(255,255,255,1)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(radiusPx, radiusPx, radiusPx, 0, Math.PI * 2);
  ctx.fill();
  canvasTex.refresh();
}

export function generateAllPlaceholderTextures(scene: Phaser.Scene, tileSize: number): void {
  generatePlayerTextures(scene);
  generateTileset(scene, tileSize);
  generateLeverTexture(scene);
  generateKeyTexture(scene);
  generateDoorTextures(scene, tileSize);
  generateCheckpointTexture(scene, tileSize);
  generateFirewallTexture(scene);
  generateEnemyTextures(scene);
}
