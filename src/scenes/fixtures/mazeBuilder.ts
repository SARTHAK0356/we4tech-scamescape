/**
 * Hand-built Tiled-JSON-shaped map generator (no Tiled editor available — see
 * docs/REVIEW-LATER.md). `buildRoomsMap` carves rectangular rooms wired
 * together by 1-wide L-shaped corridors: connectivity is guaranteed by
 * construction (every room is reachable through the corridor graph), and
 * distinct room/corridor layouts give each real level (tutorial / vault /
 * harbor) its own topology — fixing the "every level is one identical snake
 * corridor" sameness. Output funnels through `assembleTiledMap`, so the parser
 * contract (core/TiledMapLoader.ts) sees the same shape it always has.
 *
 * (The original M2 `test-room` fixture keeps its own inline snake-corridor
 * generation — it's an engine test, not player-facing content.)
 */

import type { TiledMapJSON, TiledObjectLayer, TiledTileLayer } from '@/types/tiled';

export const TILE = 32;
const FIRSTGID = 1;
const LOCAL_FLOOR = 0;
const LOCAL_WALL = 1;

export interface LevelObjectLayers {
  spawns: TiledObjectLayer;
  patrols: TiledObjectLayer;
  items: TiledObjectLayer;
  logic: TiledObjectLayer;
}

/** Pixel center of a tile — every object coordinate goes through this. */
export function pt(col: number, row: number, tile: number = TILE): { x: number; y: number } {
  return { x: col * tile + tile / 2, y: row * tile + tile / 2 };
}

function assembleTiledMap(
  cols: number,
  rows: number,
  isFloor: (col: number, row: number) => boolean,
  objectLayers: LevelObjectLayers,
): TiledMapJSON {
  const wallsData: number[] = [];
  const floorData: number[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      wallsData.push(isFloor(col, row) ? 0 : FIRSTGID + LOCAL_WALL);
      floorData.push(FIRSTGID + LOCAL_FLOOR);
    }
  }

  const floorLayer: TiledTileLayer = { type: 'tilelayer', name: 'floor', width: cols, height: rows, data: floorData };
  const wallsLayer: TiledTileLayer = { type: 'tilelayer', name: 'walls', width: cols, height: rows, data: wallsData };
  const decorLayer: TiledTileLayer = {
    type: 'tilelayer',
    name: 'decor',
    width: cols,
    height: rows,
    data: new Array(cols * rows).fill(0),
  };

  return {
    width: cols,
    height: rows,
    tilewidth: TILE,
    tileheight: TILE,
    layers: [floorLayer, wallsLayer, decorLayer, objectLayers.spawns, objectLayers.patrols, objectLayers.items, objectLayers.logic],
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

// ---------- Rooms + corridors (real levels) ----------

/** A rectangular room in tile coords. Cells on the map border are never carved (they stay wall). */
export interface RoomRect {
  col: number;
  row: number;
  w: number;
  h: number;
}

/** A corridor between two tile points, carved 1-wide as an L (horizontal leg then vertical leg). */
export interface CorridorSeg {
  from: readonly [number, number];
  to: readonly [number, number];
}

export interface RoomsSpec {
  cols: number;
  rows: number;
  rooms: readonly RoomRect[];
  corridors: readonly CorridorSeg[];
}

export function buildRoomsMap(spec: RoomsSpec, objectLayers: LevelObjectLayers): TiledMapJSON {
  const { cols, rows, rooms, corridors } = spec;
  const floor = new Array<boolean>(cols * rows).fill(false);
  const idx = (c: number, r: number): number => r * cols + c;
  const carve = (c: number, r: number): void => {
    // Never carve the outer border — it stays a solid wall ring.
    if (c > 0 && c < cols - 1 && r > 0 && r < rows - 1) floor[idx(c, r)] = true;
  };

  for (const room of rooms) {
    for (let r = room.row; r < room.row + room.h; r++) {
      for (let c = room.col; c < room.col + room.w; c++) carve(c, r);
    }
  }

  for (const seg of corridors) {
    const [c0, r0] = seg.from;
    const [c1, r1] = seg.to;
    for (let c = Math.min(c0, c1); c <= Math.max(c0, c1); c++) carve(c, r0); // horizontal leg at r0
    for (let r = Math.min(r0, r1); r <= Math.max(r0, r1); r++) carve(c1, r); // vertical leg at c1
  }

  return assembleTiledMap(cols, rows, (c, r) => floor[idx(c, r)]!, objectLayers);
}
