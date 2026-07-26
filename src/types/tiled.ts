/**
 * Minimal Tiled JSON (.tmj) map subset — only the fields the Scam Escape
 * pipeline reads (GDD §23 authoring contract). Not a full Tiled spec type;
 * extend as new fields are actually consumed.
 */

export interface TiledPropertyValue {
  name: string;
  type: string;
  value: string | number | boolean;
}

export interface TiledTileLayer {
  type: 'tilelayer';
  name: string;
  width: number;
  height: number;
  data: number[];
}

export interface TiledObject {
  id: number;
  name: string;
  type: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  properties?: TiledPropertyValue[];
  /** Points relative to (x,y) — present on polyline objects (patrols). */
  polyline?: { x: number; y: number }[];
}

export interface TiledObjectLayer {
  type: 'objectgroup';
  name: string;
  objects: TiledObject[];
}

export type TiledLayer = TiledTileLayer | TiledObjectLayer;

export interface TiledTilesetTileDef {
  id: number;
  properties?: TiledPropertyValue[];
}

export interface TiledTilesetRef {
  firstgid: number;
  name: string;
  columns: number;
  tilecount: number;
  tilewidth: number;
  tileheight: number;
  tiles?: TiledTilesetTileDef[];
}

export interface TiledMapJSON {
  width: number;
  height: number;
  tilewidth: number;
  tileheight: number;
  layers: TiledLayer[];
  tilesets: TiledTilesetRef[];
}

// ---------- Engine-facing output of core/TiledMapLoader.ts ----------

export interface Vec2Blueprint {
  x: number;
  y: number;
}

export interface EnemySpawnBlueprint {
  id: string;
  enemyType: string;
  patrolId?: string;
  x: number;
  y: number;
  /** Variant-specific tuning (e.g. Angler's sweepDegPerSec/arcDeg) — GDD §13.2. */
  params: Record<string, string | number | boolean>;
}

export interface PatrolBlueprint {
  id: string;
  loop: boolean;
  waitMs: number;
  points: Vec2Blueprint[];
}

export interface KeyBlueprint {
  id: string;
  x: number;
  y: number;
}

export interface CheckpointBlueprint {
  id: string;
  x: number;
  y: number;
}

export type SwitchKind = 'toggle' | 'timed';

export interface SwitchBlueprint {
  id: string;
  kind: SwitchKind;
  targetDoorId: string;
  x: number;
  y: number;
}

export type DoorKind = 'exit' | 'internal';

export interface DoorBlueprint {
  id: string;
  kind: DoorKind;
  x: number;
  y: number;
}

export interface TrapBlueprint {
  id: string;
  trapType: string;
  x: number;
  y: number;
  params: Record<string, string | number | boolean>;
}

export interface LevelBlueprint {
  tileWidth: number;
  tileHeight: number;
  cols: number;
  rows: number;
  /** Visual tile index into the (currently placeholder) tileset: 0 floor / 1 wall — utils/textureKeys.ts TILE_INDEX. */
  renderGrid: number[][];
  /** Authoritative collision mask, derived from the walls layer's `collides` tile property (GDD §7.2). */
  wallGrid: boolean[][];
  playerSpawn: Vec2Blueprint;
  enemySpawns: EnemySpawnBlueprint[];
  patrols: PatrolBlueprint[];
  keys: KeyBlueprint[];
  checkpoints: CheckpointBlueprint[];
  switches: SwitchBlueprint[];
  doors: DoorBlueprint[];
  traps: TrapBlueprint[];
}
