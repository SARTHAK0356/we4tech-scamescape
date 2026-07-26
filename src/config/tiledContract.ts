/**
 * The Tiled authoring contract (GDD §23) — shared layer/object/property names.
 * Content authors and engine code both read from here so a typo can't silently
 * desync a .tmj file from the code that consumes it.
 *
 * M1 uses a procedurally generated test map (no real .tmj yet — see
 * docs/REVIEW-LATER.md); real per-level Tiled files land at M2.
 */

export const TILED_LAYERS = Object.freeze({
  FLOOR: 'floor',
  WALLS: 'walls',
  DECOR: 'decor',
});

export const TILED_OBJECT_LAYERS = Object.freeze({
  SPAWNS: 'spawns',
  PATROLS: 'patrols',
  ITEMS: 'items',
  LOGIC: 'logic',
});

/** Custom tile property on the `walls` layer's tileset (GDD §7.2). */
export const TILED_PROPS = Object.freeze({
  COLLIDES: 'collides',
});

/** Object `type` values expected on the `spawns` layer (GDD §23). */
export const SPAWN_TYPES = Object.freeze({
  PLAYER: 'player',
  ENEMY: 'enemy',
});

/** Object `type` values expected on the `logic` layer (GDD §23, §7.5). */
export const LOGIC_TYPES = Object.freeze({
  CHECKPOINT: 'checkpoint',
  TRAP: 'trap',
  SWITCH: 'switch',
  DOOR: 'door',
  EXIT: 'exit',
});
