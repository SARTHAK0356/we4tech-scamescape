/**
 * M2 fixture: an object with EXACTLY the shape Tiled's JSON (.tmj) export
 * produces, built programmatically (not hand-typed ASCII, to avoid
 * transcription errors) — see core/TiledMapLoader.ts for the parser that
 * consumes it. Exercises every GDD §23 layer/object kind once, laid out as a
 * single linear "snake" corridor: branching maze *design* is content work
 * (M7); this fixture only proves the loading pipeline end to end.
 *
 * Delete once a real per-level .tmj (authored in Tiled, once installed)
 * replaces it at M2 content time / M7 (see docs/REVIEW-LATER.md).
 */

import type { TiledMapJSON, TiledObject, TiledObjectLayer, TiledTileLayer } from '@/types/tiled';

const COLS = 20;
const ROWS = 15;
const TILE = 32;
const FIRSTGID = 1;
const LOCAL_FLOOR = 0;
const LOCAL_WALL = 1;

// Boustrophedon ("snake") corridor: odd rows are horizontal bands spanning
// col 1..18; consecutive bands connect through a single-tile gap punched in
// the wall row between them, alternating ends — guarantees one continuous,
// fully-reachable path with no hand-verification risk.
const CORRIDOR_ROWS = [1, 3, 5, 7, 9, 11, 13];
const CONNECTOR_GAPS: Record<number, number> = { 2: 18, 4: 1, 6: 18, 8: 1, 10: 18, 12: 1 };

function isFloor(col: number, row: number): boolean {
  if (CORRIDOR_ROWS.includes(row)) return col >= 1 && col <= 18;
  const gapCol = CONNECTOR_GAPS[row];
  return gapCol !== undefined && col === gapCol;
}

function buildWallsData(): number[] {
  const data: number[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) data.push(isFloor(col, row) ? 0 : FIRSTGID + LOCAL_WALL);
  }
  return data;
}

function buildFloorData(): number[] {
  return new Array(COLS * ROWS).fill(FIRSTGID + LOCAL_FLOOR);
}

function pt(col: number, row: number): { x: number; y: number } {
  return { x: col * TILE + TILE / 2, y: row * TILE + TILE / 2 };
}

export function buildTestTiledMap(): TiledMapJSON {
  let nextObjId = 1;
  const obj = (partial: Omit<TiledObject, 'id'>): TiledObject => ({ id: nextObjId++, ...partial });

  const floorLayer: TiledTileLayer = {
    type: 'tilelayer',
    name: 'floor',
    width: COLS,
    height: ROWS,
    data: buildFloorData(),
  };
  const wallsLayer: TiledTileLayer = {
    type: 'tilelayer',
    name: 'walls',
    width: COLS,
    height: ROWS,
    data: buildWallsData(),
  };
  const decorLayer: TiledTileLayer = {
    type: 'tilelayer',
    name: 'decor',
    width: COLS,
    height: ROWS,
    data: new Array(COLS * ROWS).fill(0),
  };

  const spawns: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'spawns',
    objects: [
      obj({ name: 'player_spawn', type: 'player', ...pt(1, 1) }),
      obj({
        name: 'enemy_patrol_1',
        type: 'enemy',
        ...pt(9, 9),
        properties: [
          { name: 'enemyType', type: 'string', value: 'patrol' },
          { name: 'patrolId', type: 'string', value: 'patrol_1' },
        ],
      }),
      obj({
        name: 'enemy_angler_1',
        type: 'enemy',
        ...pt(13, 5),
        properties: [
          { name: 'enemyType', type: 'string', value: 'angler' },
          { name: 'sweepDegPerSec', type: 'int', value: 25 },
          { name: 'arcDeg', type: 'int', value: 100 },
          { name: 'facingDeg', type: 'int', value: 90 },
        ],
      }),
      obj({
        name: 'enemy_caller_1',
        type: 'enemy',
        ...pt(5, 13),
        properties: [
          { name: 'enemyType', type: 'string', value: 'caller' },
          { name: 'patrolId', type: 'string', value: 'patrol_2' },
        ],
      }),
    ],
  };

  const patrols: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'patrols',
    objects: [
      {
        id: nextObjId++,
        name: 'patrol_1',
        type: '',
        x: 0,
        y: 0,
        properties: [{ name: 'loop', type: 'bool', value: true }],
        polyline: [pt(3, 9), pt(9, 9)],
      },
      {
        id: nextObjId++,
        name: 'patrol_2',
        type: '',
        x: 0,
        y: 0,
        properties: [{ name: 'loop', type: 'bool', value: true }],
        polyline: [pt(3, 13), pt(9, 13)],
      },
    ],
  };

  const items: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'items',
    objects: [
      obj({
        name: 'key_1',
        type: 'key',
        ...pt(17, 1),
        properties: [{ name: 'keyId', type: 'string', value: 'key_1' }],
      }),
      obj({
        name: 'key_2',
        type: 'key',
        ...pt(3, 9),
        properties: [{ name: 'keyId', type: 'string', value: 'key_2' }],
      }),
      obj({
        name: 'key_3',
        type: 'key',
        ...pt(9, 11),
        properties: [{ name: 'keyId', type: 'string', value: 'key_3' }],
      }),
    ],
  };

  const logic: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'logic',
    objects: [
      obj({ name: 'checkpoint_1', type: 'checkpoint', ...pt(9, 1) }),
      obj({ name: 'checkpoint_2', type: 'checkpoint', ...pt(9, 5) }),
      obj({
        name: 'trap_firewall_1',
        type: 'trap',
        ...pt(9, 3),
        properties: [
          { name: 'trapType', type: 'string', value: 'firewallBeam' },
          { name: 'cycleMs', type: 'int', value: 2000 },
        ],
      }),
      obj({
        name: 'switch_1',
        type: 'switch',
        ...pt(15, 7),
        properties: [
          { name: 'kind', type: 'string', value: 'toggle' },
          { name: 'targetDoorId', type: 'string', value: 'door_internal_1' },
        ],
      }),
      obj({
        name: 'door_internal_1',
        type: 'door',
        ...pt(3, 7),
        properties: [{ name: 'kind', type: 'string', value: 'internal' }],
      }),
      obj({
        name: 'door_exit',
        type: 'door',
        ...pt(18, 13),
        properties: [{ name: 'kind', type: 'string', value: 'exit' }],
      }),
    ],
  };

  return {
    width: COLS,
    height: ROWS,
    tilewidth: TILE,
    tileheight: TILE,
    layers: [floorLayer, wallsLayer, decorLayer, spawns, patrols, items, logic],
    tilesets: [
      {
        firstgid: FIRSTGID,
        name: 'placeholder',
        columns: 2,
        tilecount: 2,
        tilewidth: TILE,
        tileheight: TILE,
        tiles: [{ id: LOCAL_WALL, properties: [{ name: 'collides', type: 'bool', value: true }] }],
      },
    ],
  };
}
