/**
 * Procedurally generates the maze's canvas art from `PALETTE` (utils/textureKeys.ts),
 * which mirrors the DOM theme in `ui/styles/tokens.css` — so the gameplay view and
 * the menus read as one product rather than two.
 *
 * Everything is drawn with Phaser `Graphics`, which has no blur, so *glow is faked*
 * by stacking a few progressively larger shapes at low alpha under each bright
 * element (`glowCircle` / `glowRoundedRect`). That is what gives the phosphor look
 * without shaders or image assets.
 *
 * Sprite dimensions are deliberately unchanged from the greybox versions (player 28,
 * enemy 26, key 22, tile 32) — hitboxes, `setSize` calls and placement maths all key
 * off these, so this is a pure repaint with no gameplay consequences.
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

/** Stacked translucent discs under a bright element — a blur-free bloom. */
function glowCircle(
  g: Phaser.GameObjects.Graphics,
  x: number,
  y: number,
  radius: number,
  color: number,
  layers = 3,
  strength = 0.22,
): void {
  for (let i = layers; i >= 1; i--) {
    g.fillStyle(color, strength / (i + 1));
    g.fillCircle(x, y, radius + i * 2.5);
  }
}

/** Rounded-rect equivalent of `glowCircle`, for the bot bodies and prop tiles. */
function glowRoundedRect(
  g: Phaser.GameObjects.Graphics,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  color: number,
  layers = 3,
  strength = 0.2,
): void {
  for (let i = layers; i >= 1; i--) {
    const pad = i * 2;
    g.fillStyle(color, strength / (i + 1));
    g.fillRoundedRect(x - pad, y - pad, w + pad * 2, h + pad * 2, r + pad);
  }
}

/**
 * Player: a lit phosphor core with a bright facing wedge — the highest-contrast
 * thing on screen, so the player never gets lost against the maze (GDD §7.9).
 */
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
    const c = PLAYER_SIZE / 2;
    const bodyR = 9;

    glowCircle(g, c, c, bodyR, PALETTE.accentBright, 3, 0.3);
    g.fillStyle(PALETTE.accentDim, 1);
    g.fillCircle(c, c, bodyR);
    g.lineStyle(2, PALETTE.accentBright, 1);
    g.strokeCircle(c, c, bodyR);

    // Facing wedge in near-white green — reads at a glance even inside the fog radius.
    const angle = Phaser.Math.DegToRad(angleDeg);
    const tip = { x: c + Math.cos(angle) * (bodyR + 3), y: c + Math.sin(angle) * (bodyR + 3) };
    const a1 = angle + Phaser.Math.DegToRad(145);
    const a2 = angle - Phaser.Math.DegToRad(145);
    g.fillStyle(PALETTE.fg, 1);
    g.fillTriangle(
      tip.x,
      tip.y,
      c + Math.cos(a1) * 5,
      c + Math.sin(a1) * 5,
      c + Math.cos(a2) * 5,
      c + Math.sin(a2) * 5,
    );

    g.generateTexture(key, PLAYER_SIZE, PLAYER_SIZE);
    g.destroy();
  }
}

/**
 * 2-frame tileset (floor, wall) side by side so `Tilemap.addTilesetImage` slices it.
 *
 * Walls are separated from floor by a lit rim rather than by fill luminance: on a
 * dark theme every fill sits near-black, so an edge is what actually communicates
 * "solid". Floor detail stays under the §18 ≤8%-contrast rule so it never reads as
 * an obstacle.
 */
export function generateTileset(scene: Phaser.Scene, tileSize: number): void {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);

  // Frame 0: floor — faint grid, like a dim terminal substrate.
  g.fillStyle(PALETTE.floor, 1);
  g.fillRect(0, 0, tileSize, tileSize);
  g.lineStyle(1, PALETTE.floorGrid, 1);
  g.beginPath();
  g.moveTo(tileSize - 0.5, 0);
  g.lineTo(tileSize - 0.5, tileSize);
  g.moveTo(0, tileSize - 0.5);
  g.lineTo(tileSize, tileSize - 0.5);
  g.strokePath();
  // Centre tick — barely-there detail that keeps large floors from looking flat.
  g.fillStyle(PALETTE.floorGrid, 1);
  g.fillRect(tileSize / 2 - 1, tileSize / 2 - 1, 2, 2);

  // Frame 1: wall — dark mass, rim-lit so the maze geometry is unmistakable.
  const wx = tileSize;
  g.fillStyle(PALETTE.wall, 1);
  g.fillRect(wx, 0, tileSize, tileSize);
  g.lineStyle(2, PALETTE.wallEdge, 0.55);
  g.strokeRect(wx + 1, 1, tileSize - 2, tileSize - 2);
  g.lineStyle(1, PALETTE.wallEdgeLit, 0.4);
  g.beginPath();
  g.moveTo(wx + 2, 1.5);
  g.lineTo(wx + tileSize - 2, 1.5);
  g.strokePath();

  g.generateTexture(TILESET_KEY, tileSize * 2, tileSize);
  g.destroy();
}

/** Interactable prop — amber is the "you can use this" language (GDD §7.5). */
export function generateLeverTexture(scene: Phaser.Scene): void {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  const size = 24;
  const inset = 4;
  const box = size - inset * 2;
  glowRoundedRect(g, inset, inset, box, box, 4, PALETTE.amber, 3, 0.3);
  g.fillStyle(PALETTE.wall, 1);
  g.fillRoundedRect(inset, inset, box, box, 4);
  g.lineStyle(2, PALETTE.amber, 1);
  g.strokeRoundedRect(inset, inset, box, box, 4);
  g.fillStyle(PALETTE.amber, 1);
  g.fillRect(size / 2 - 1.5, inset + 3, 3, box - 6);
  g.generateTexture(LEVER_TEXTURE_KEY, size, size);
  g.destroy();
}

/** Knowledge Key: amber diamond with a lit core (bob + pulse are applied by the entity). */
export function generateKeyTexture(scene: Phaser.Scene): void {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  const size = 22;
  const c = size / 2;
  const r = 7;

  glowCircle(g, c, c, r, PALETTE.amber, 3, 0.34);
  const diamond = (rad: number) => [
    { x: c, y: c - rad },
    { x: c + rad, y: c },
    { x: c, y: c + rad },
    { x: c - rad, y: c },
  ];
  g.fillStyle(PALETTE.amber, 1);
  g.fillPoints(diamond(r), true);
  g.fillStyle(PALETTE.fg, 0.9);
  g.fillPoints(diamond(r * 0.42), true);
  g.generateTexture(KEY_TEXTURE_KEY, size, size);
  g.destroy();
}

/** Door: locked reads as a barred hazard, unlocked as an open lit gateway (GDD §7.5). */
export function generateDoorTextures(scene: Phaser.Scene, tileSize: number): void {
  const draw = (key: string, color: number, open: boolean): void => {
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(PALETTE.wall, 1);
    g.fillRect(0, 0, tileSize, tileSize);

    if (open) {
      // Two lit jambs with a clear gap between them — the way through.
      glowRoundedRect(g, 0, 0, tileSize * 0.26, tileSize, 2, color, 2, 0.3);
      glowRoundedRect(g, tileSize * 0.74, 0, tileSize * 0.26, tileSize, 2, color, 2, 0.3);
      g.fillStyle(color, 1);
      g.fillRect(0, 0, tileSize * 0.26, tileSize);
      g.fillRect(tileSize * 0.74, 0, tileSize * 0.26, tileSize);
    } else {
      g.fillStyle(color, 0.18);
      g.fillRect(0, 0, tileSize, tileSize);
      // Horizontal bars: a shape difference, so locked/unlocked isn't colour-only.
      g.fillStyle(color, 1);
      for (let i = 0; i < 4; i++) g.fillRect(2, 4 + i * 8, tileSize - 4, 3);
      g.lineStyle(2, color, 1);
      g.strokeRect(1, 1, tileSize - 2, tileSize - 2);
    }
    g.generateTexture(key, tileSize, tileSize);
    g.destroy();
  };
  draw(DOOR_TEXTURE_KEYS.locked, PALETTE.danger, false);
  draw(DOOR_TEXTURE_KEYS.unlocked, PALETTE.accentBright, true);
}

/** Checkpoint pad: a lit ring on the floor (GDD §7.3). */
export function generateCheckpointTexture(scene: Phaser.Scene, tileSize: number): void {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  const c = tileSize / 2;
  const r = tileSize * 0.32;
  for (let i = 3; i >= 1; i--) {
    g.lineStyle(2 + i * 2, PALETTE.accent, 0.12 / i);
    g.strokeCircle(c, c, r);
  }
  g.lineStyle(3, PALETTE.accentBright, 1);
  g.strokeCircle(c, c, r);
  g.fillStyle(PALETTE.accentBright, 0.85);
  g.fillCircle(c, c, 2.5);
  g.generateTexture(CHECKPOINT_TEXTURE_KEY, tileSize, tileSize);
  g.destroy();
}

/** Firewall beam: hot core inside a danger-coloured bloom; phase is tinted at runtime. */
export function generateFirewallTexture(scene: Phaser.Scene): void {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  const w = 30;
  const h = 8;
  for (let i = 3; i >= 1; i--) {
    g.fillStyle(PALETTE.danger, 0.2 / i);
    g.fillRect(0, h / 2 - (h / 2 + i * 1.5), w, h + i * 3);
  }
  g.fillStyle(PALETTE.danger, 1);
  g.fillRect(0, 1, w, h - 2);
  g.fillStyle(PALETTE.fg, 0.75);
  g.fillRect(0, h / 2 - 1, w, 2);
  g.generateTexture(FIREWALL_TEXTURE_KEY, w, h);
  g.destroy();
}

/**
 * Scam Bots: one silhouette family (dark rounded chassis + lit visor) so *colour and
 * accessory*, not shape-reading, carry the variant — GDD §18. Hues stay far apart for
 * colour-blind safety, and the visor shape differs per variant as a second channel.
 */
export function generateEnemyTextures(scene: Phaser.Scene): void {
  const size = 26;
  const variants: Record<keyof typeof ENEMY_TEXTURE_KEYS, number> = {
    patrol: PALETTE.danger,
    angler: PALETTE.violet,
    caller: PALETTE.info,
  };
  for (const [variant, accent] of Object.entries(variants)) {
    const key = ENEMY_TEXTURE_KEYS[variant as keyof typeof ENEMY_TEXTURE_KEYS];
    const g = scene.make.graphics({ x: 0, y: 0 }, false);
    const inset = 3;
    const box = size - inset * 2;

    glowRoundedRect(g, inset, inset, box, box, 6, accent, 3, 0.26);
    g.fillStyle(PALETTE.wall, 1);
    g.fillRoundedRect(inset, inset, box, box, 6);
    g.lineStyle(2, accent, 0.95);
    g.strokeRoundedRect(inset, inset, box, box, 6);

    // Visor: full bar (patrol), narrow lamp (angler), split earpieces (caller).
    g.fillStyle(accent, 1);
    const vy = inset + box * 0.34;
    const vh = box * 0.22;
    if (variant === 'angler') {
      g.fillRect(inset + box * 0.34, vy, box * 0.32, vh);
    } else if (variant === 'caller') {
      g.fillRect(inset + box * 0.1, vy, box * 0.24, vh);
      g.fillRect(inset + box * 0.66, vy, box * 0.24, vh);
    } else {
      g.fillRect(inset + box * 0.14, vy, box * 0.72, vh);
    }
    g.fillStyle(PALETTE.fg, 0.5);
    g.fillRect(inset + box * 0.14, vy, box * 0.72, 1);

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
