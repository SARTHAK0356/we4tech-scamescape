/**
 * Texture key/index constants shared between the Phaser-dependent generator
 * (placeholderArt.ts) and pure logic (e.g. scenes/fixtures/testMap.ts) that
 * must NOT import 'phaser' — Phaser's global OS/device detection throws
 * outside a browser (window), which would break Vitest's node environment
 * for anything that transitively imports it (GDD §21.2: core/pure logic
 * stays framework-agnostic and test-friendly).
 */

export const PALETTE = Object.freeze({
  ink: 0x1e2233,
  paper: 0xf7f9fc,
  teal: 0x19b5a3,
  coral: 0xff6b6b,
  amber: 0xffc145,
  sky: 0x4d9de0,
  violet: 0x7c6ff0,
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
