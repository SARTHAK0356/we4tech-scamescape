/**
 * Texture key/index constants shared between the Phaser-dependent generator
 * (placeholderArt.ts) and pure logic (e.g. scenes/fixtures/testMap.ts) that
 * must NOT import 'phaser' — Phaser's global OS/device detection throws
 * outside a browser (window), which would break Vitest's node environment
 * for anything that transitively imports it (GDD §21.2: core/pure logic
 * stays framework-agnostic and test-friendly).
 */

/**
 * Canvas palette — mirrors the DOM theme in `ui/styles/tokens.css` so the maze
 * and the menus read as one product. This replaces the GDD §18 "Friendly
 * Flat-Tech" palette (near-white `paper` floors on navy `ink` walls), which
 * left gameplay rendering effectively in light mode while every menu was dark.
 *
 * Depth here comes from *edge light*, not fill luminance: on a dark theme every
 * surface sits near-black, so walls are separated from floor by a lit rim
 * rather than by being the darkest fill (the §18 rule, restated for a dark
 * scene). Hazard/reward hues stay hue-distinct for colour-blind safety and are
 * always paired with a shape, never colour alone.
 */
export const PALETTE = Object.freeze({
  /** Deepest surface — matches `--bg`, and the Phaser canvas clear colour. */
  void: 0x050a07,
  /** Wall fill: the solid mass of the maze. */
  wall: 0x050b08,
  /** Wall rim light — what actually makes walls legible on a dark floor. */
  wallEdge: 0x1f7a4a,
  /** Wall top highlight, brightest structural line. */
  wallEdgeLit: 0x2fe07a,
  /** Walkable floor. */
  floor: 0x0a140e,
  /** Floor grid detail — kept under the §18 "≤8% contrast" rule so it never reads as an obstacle. */
  floorGrid: 0x12211a,

  /** Phosphor accents — `--accent` / `--accent-bright` / `--accent-dim`. */
  accent: 0x2fe07a,
  accentBright: 0x5effa0,
  accentDim: 0x17693f,
  /** Near-white green, `--fg` — highest-contrast mark in the scene. */
  fg: 0xd9ffe9,

  /** Semantic, hue-distinct (`--warn` / `--danger` / `--info`). */
  amber: 0xffc145,
  danger: 0xff5c6c,
  info: 0x4db8e0,
  /**
   * Pushed magenta-ward from the DOM token's `#9d7cff`: as bot-variant colours,
   * violet and the Caller's blue sat only 59° apart in hue, which is tight under a
   * colour-vision deficiency. At `#c47cff` the three bot hues are ≥77° apart. The
   * visor *shape* differs per variant too, so variant is never colour-only.
   */
  violet: 0xc47cff,
});

export const PLAYER_TEXTURE_KEYS = Object.freeze({
  down: 'ph_player_down',
  up: 'ph_player_up',
  left: 'ph_player_left',
  right: 'ph_player_right',
});

export const TILESET_KEY = 'ph_tileset';
export const TILE_INDEX = Object.freeze({ FLOOR: 0, WALL: 1 });
export const LEVER_TEXTURE_KEY = 'ph_lever';

export const KEY_TEXTURE_KEY = 'ph_key';
export const DOOR_TEXTURE_KEYS = Object.freeze({
  locked: 'ph_door_locked',
  unlocked: 'ph_door_unlocked',
});
/** Switches reuse the M1 lever texture — same "amber rounded square = interactable" language. */
export const SWITCH_TEXTURE_KEY = LEVER_TEXTURE_KEY;
export const CHECKPOINT_TEXTURE_KEY = 'ph_checkpoint';
export const FIREWALL_TEXTURE_KEY = 'ph_firewall_beam';

export const ENEMY_TEXTURE_KEYS = Object.freeze({
  patrol: 'ph_enemy_patrol',
  angler: 'ph_enemy_angler',
  caller: 'ph_enemy_caller',
});
/** Vision-cone fill color per FSM mode (GDD §13.2: state must be readable at a glance). */
export const VISION_CONE_COLORS = Object.freeze({
  PATROL: 0x4d9de0,
  SUSPICIOUS: 0xffc145,
  CHASE: 0xff6b6b,
  SEARCH: 0xffc145,
  RETURN: 0x4d9de0,
});

/** Soft radial-gradient "reveal" brush erased into the fog RenderTexture (GDD §7.6, Explorer mode). */
export const FOG_BRUSH_KEY = 'fx_fog_brush';
